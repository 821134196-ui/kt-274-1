import {
  Order,
  GarmentItem,
  OrderStatus,
  GarmentStatus,
  CreateOrderRequest,
  CreateOrderResponse,
  OrderDetailResponse,
  CancelOrderRequest,
  PaymentMethod,
  PaymentStatus,
  PaymentRecord,
  OrderReview,
  CreateReviewRequest,
  UserRole,
  UrgencyLevel,
  ID,
  Appointment,
  TaskStatus,
  TaskType,
  RiderTask,
  GarmentPhoto
} from '@laundry/common';
import { canTransitionOrderStatus } from '@laundry/common';
import {
  OrderRepository,
  GarmentRepository,
  PaymentRepository,
  ReviewRepository,
  createNewId,
  generateOrderNo,
  generateTagNumber
} from './repository';
import {
  createGarmentItem,
  createOrderPricing,
  estimatePrice
} from './pricing-service';

export function createOrder(
  userId: ID,
  request: CreateOrderRequest
): CreateOrderResponse {
  const now = new Date();
  const orderId = createNewId();
  const orderNo = generateOrderNo();

  const garments: GarmentItem[] = request.garments.map(g =>
    createGarmentItem(orderId, g)
  );

  const pricing = createOrderPricing(
    garments,
    request.urgency
  );

  const pickupAppointment: Appointment = {
    id: createNewId(),
    orderId,
    type: 'pickup',
    addressId: request.pickupAppointment.addressId,
    timeSlot: {
      date: request.pickupAppointment.timeSlot.date,
      startTime: request.pickupAppointment.timeSlot.startTime,
      endTime: request.pickupAppointment.timeSlot.endTime,
      capacity: 10,
      booked: 1
    },
    status: TaskStatus.PENDING,
    photos: [],
    rescheduleCount: 0,
    createdAt: now,
    updatedAt: now
  };

  const deliveryAppointment: Appointment = {
    id: createNewId(),
    orderId,
    type: 'delivery',
    addressId: request.deliveryAppointment.addressId,
    timeSlot: {
      date: request.deliveryAppointment.timeSlot.date,
      startTime: request.deliveryAppointment.timeSlot.startTime,
      endTime: request.deliveryAppointment.timeSlot.endTime,
      capacity: 10,
      booked: 1
    },
    status: TaskStatus.PENDING,
    photos: [],
    rescheduleCount: 0,
    createdAt: now,
    updatedAt: now
  };

  let initialStatus: OrderStatus;
  if (request.paymentMethod === PaymentMethod.POSTPAID) {
    initialStatus = OrderStatus.PENDING_PICKUP;
  } else {
    initialStatus = OrderStatus.PENDING_PAYMENT;
  }

  const order: Order = {
    id: orderId,
    orderNo,
    userId,
    status: initialStatus,
    statusHistory: [{
      status: initialStatus,
      timestamp: now,
      remark: request.customerRemark
    }],
    garments,
    pricing,
    pickupAppointment,
    deliveryAppointment,
    riderTasks: [],
    urgency: request.urgency,
    couponId: request.couponId,
    paymentMethod: request.paymentMethod,
    paymentRecords: [],
    customerRemark: request.customerRemark,
    createdAt: now,
    updatedAt: now
  };

  OrderRepository.save(order);

  return {
    orderId,
    orderNo,
    totalAmount: pricing.totalAmount,
    paymentStatus: initialStatus === OrderStatus.PENDING_PAYMENT ? 'pending' : 'pending_pickup'
  };
}

export function getOrderDetail(orderId: ID): OrderDetailResponse | null {
  const order = OrderRepository.findById(orderId);
  if (!order) return null;

  return {
    id: order.id,
    orderNo: order.orderNo,
    status: order.status,
    statusHistory: order.statusHistory.map(h => ({
      status: h.status,
      timestamp: h.timestamp,
      remark: h.remark
    })),
    garments: order.garments.map(g => ({
      id: g.id,
      category: g.category,
      material: g.material,
      processes: g.processes,
      quantity: g.quantity,
      unitPrice: g.unitPrice,
      estimatedPrice: g.estimatedPrice,
      finalPrice: g.finalPrice,
      status: g.status,
      tagNumber: g.tagNumber,
      statusHistory: g.statusHistory.map(h => ({
        status: h.status,
        timestamp: h.timestamp,
        remark: h.remark
      })),
      photos: g.photos.map(p => ({
        url: p.url,
        type: p.type,
        timestamp: p.timestamp
      }))
    })),
    pricing: {
      subTotal: order.pricing.subTotal,
      memberDiscount: order.pricing.memberDiscount,
      couponDiscount: order.pricing.couponDiscount,
      urgentFee: order.pricing.urgentFee,
      deliveryFee: order.pricing.deliveryFee,
      pickupFee: order.pricing.pickupFee,
      totalAmount: order.pricing.totalAmount,
      paidAmount: order.pricing.paidAmount,
      pendingAmount: order.pricing.pendingAmount
    },
    pickupAppointment: order.pickupAppointment ? {
      address: order.pickupAppointment.addressId,
      timeSlot: `${order.pickupAppointment.timeSlot.date} ${order.pickupAppointment.timeSlot.startTime}-${order.pickupAppointment.timeSlot.endTime}`,
      status: order.pickupAppointment.status
    } : undefined,
    deliveryAppointment: order.deliveryAppointment ? {
      address: order.deliveryAppointment.addressId,
      timeSlot: `${order.deliveryAppointment.timeSlot.date} ${order.deliveryAppointment.timeSlot.startTime}-${order.deliveryAppointment.timeSlot.endTime}`,
      status: order.deliveryAppointment.status
    } : undefined,
    urgency: order.urgency,
    createdAt: order.createdAt,
    expectedDeliveryDate: order.expectedDeliveryDate
  };
}

export function cancelOrder(
  orderId: ID,
  request: CancelOrderRequest,
  operatorId?: ID
): Order | null {
  const order = OrderRepository.findById(orderId);
  if (!order) return null;

  const cancellableStatuses = [
    OrderStatus.PENDING_PAYMENT,
    OrderStatus.PAID,
    OrderStatus.PENDING_PICKUP
  ];

  if (!cancellableStatuses.includes(order.status)) {
    return null;
  }

  return OrderRepository.updateStatus(
    orderId,
    OrderStatus.CANCELLED,
    operatorId,
    request.reason
  ) || null;
}

export function payOrder(
  orderId: ID,
  amount: number,
  method: PaymentMethod,
  userId: ID
): PaymentRecord {
  const now = new Date();
  const order = OrderRepository.findById(orderId)!;

  const paymentRecord: PaymentRecord = {
    id: createNewId(),
    orderId,
    userId,
    amount,
    method,
    status: PaymentStatus.PAID,
    paidAt: now,
    createdAt: now,
    updatedAt: now
  };

  PaymentRepository.save(paymentRecord);

  order.pricing.paidAmount += amount;
  order.pricing.pendingAmount = Math.max(0, order.pricing.totalAmount - order.pricing.paidAmount);

  if (order.pricing.pendingAmount === 0 && order.status === OrderStatus.PENDING_PAYMENT) {
    OrderRepository.updateStatus(orderId, OrderStatus.PAID);
    OrderRepository.updateStatus(orderId, OrderStatus.PENDING_PICKUP);
  }

  OrderRepository.save(order);

  return paymentRecord;
}

export function createReview(
  userId: ID,
  request: CreateReviewRequest
): OrderReview {
  const now = new Date();

  const review: OrderReview = {
    id: createNewId(),
    orderId: request.orderId,
    userId,
    rating: request.rating,
    content: request.content,
    photos: request.photos,
    garments: request.garments,
    createdAt: now,
    updatedAt: now
  };

  ReviewRepository.save(review);

  const order = OrderRepository.findById(request.orderId);
  if (order && order.status === OrderStatus.DELIVERED) {
    OrderRepository.updateStatus(request.orderId, OrderStatus.COMPLETED, userId);
  }

  return review;
}

export function updateOrderStatus(
  orderId: ID,
  newStatus: OrderStatus,
  operatorId?: ID,
  operatorRole?: UserRole,
  remark?: string
): Order | null {
  const order = OrderRepository.findById(orderId);
  if (!order) return null;

  if (!canTransitionOrderStatus(order.status, newStatus)) {
    return null;
  }

  return OrderRepository.updateStatus(orderId, newStatus, operatorId, remark) || null;
}

export function getUserOrders(
  userId: ID,
  status?: OrderStatus,
  page?: number,
  pageSize?: number
) {
  let orders = OrderRepository.findByUserId(userId, status);
  const total = orders.length;

  if (page && pageSize) {
    const start = (page - 1) * pageSize;
    orders = orders.slice(start, start + pageSize);
  }

  return { list: orders, total, page: page || 1, pageSize: pageSize || 20 };
}

export function getOrderTrack(orderId: ID) {
  const order = OrderRepository.findById(orderId);
  if (!order) return null;

  return {
    orderId: order.id,
    orderNo: order.orderNo,
    currentStatus: order.status,
    statusHistory: order.statusHistory,
    garments: order.garments.map(g => ({
      id: g.id,
      tagNumber: g.tagNumber,
      category: g.category,
      status: g.status,
      statusHistory: g.statusHistory
    }))
  };
}

export { estimatePrice };
export * from './repository';
export * from './pricing-service';
