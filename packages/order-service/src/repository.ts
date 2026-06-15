import { Order, GarmentItem, PaymentRecord, OrderReview, ID, OrderStatus, GarmentStatus, UserRole, PaymentStatus, PaymentMethod, CouponStatus, MembershipLevel } from '@laundry/common';
import { v4 as uuidv4 } from 'uuid';

const orders = new Map<ID, Order>();
const garmentItems = new Map<ID, GarmentItem>();
const paymentRecords = new Map<ID, PaymentRecord>();
const reviews = new Map<ID, OrderReview>();

export function generateOrderNo(): string {
  const now = new Date();
  const datePart = now.getFullYear().toString() +
    (now.getMonth() + 1).toString().padStart(2, '0') +
    now.getDate().toString().padStart(2, '0');
  const randomPart = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `LY${datePart}${randomPart}`;
}

export function generateTagNumber(): string {
  return 'TG' + Math.random().toString(36).substring(2, 10).toUpperCase();
}

export const OrderRepository = {
  save(order: Order): Order {
    orders.set(order.id, order);
    order.garments.forEach(g => garmentItems.set(g.id, g));
    return order;
  },

  findById(id: ID): Order | undefined {
    return orders.get(id);
  },

  findByOrderNo(orderNo: string): Order | undefined {
    return Array.from(orders.values()).find(o => o.orderNo === orderNo);
  },

  findByUserId(userId: ID, status?: OrderStatus): Order[] {
    let result = Array.from(orders.values()).filter(o => o.userId === userId);
    if (status) {
      result = result.filter(o => o.status === status);
    }
    return result.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  },

  findAll(status?: OrderStatus): Order[] {
    let result = Array.from(orders.values());
    if (status) {
      result = result.filter(o => o.status === status);
    }
    return result.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  },

  findByStatuses(statuses: OrderStatus[]): Order[] {
    return Array.from(orders.values())
      .filter(o => statuses.includes(o.status))
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  },

  updateStatus(orderId: ID, status: OrderStatus, operatorId?: ID, remark?: string): Order | undefined {
    const order = orders.get(orderId);
    if (!order) return undefined;
    order.status = status;
    order.statusHistory.push({
      status,
      timestamp: new Date(),
      operatorId,
      remark
    });
    order.updatedAt = new Date();
    return order;
  },

  updatePricing(orderId: ID, pricing: Order['pricing']): Order | undefined {
    const order = orders.get(orderId);
    if (!order) return undefined;
    order.pricing = pricing;
    order.updatedAt = new Date();
    return order;
  }
};

export const GarmentRepository = {
  save(garment: GarmentItem): GarmentItem {
    garmentItems.set(garment.id, garment);
    const order = orders.get(garment.orderId);
    if (order) {
      const idx = order.garments.findIndex(g => g.id === garment.id);
      if (idx >= 0) {
        order.garments[idx] = garment;
      } else {
        order.garments.push(garment);
      }
    }
    return garment;
  },

  findById(id: ID): GarmentItem | undefined {
    return garmentItems.get(id);
  },

  findByOrderId(orderId: ID): GarmentItem[] {
    return Array.from(garmentItems.values()).filter(g => g.orderId === orderId);
  },

  findByTagNumber(tagNumber: string): GarmentItem | undefined {
    return Array.from(garmentItems.values()).find(g => g.tagNumber === tagNumber);
  },

  findByBatchId(batchId: ID): GarmentItem[] {
    return Array.from(garmentItems.values()).filter(g => g.batchId === batchId);
  },

  findByFactoryId(factoryId: ID): GarmentItem[] {
    return Array.from(garmentItems.values()).filter(g => g.currentFactoryId === factoryId);
  },

  findByStoreId(storeId: ID): GarmentItem[] {
    return Array.from(garmentItems.values()).filter(g => g.currentStoreId === storeId);
  },

  findByStatus(status: GarmentStatus): GarmentItem[] {
    return Array.from(garmentItems.values()).filter(g => g.status === status);
  },

  updateStatus(garmentId: ID, status: GarmentStatus, operatorId?: ID, operatorRole?: UserRole, location?: string, remark?: string): GarmentItem | undefined {
    const garment = garmentItems.get(garmentId);
    if (!garment) return undefined;
    garment.status = status;
    garment.statusHistory.push({
      status,
      timestamp: new Date(),
      operatorId,
      operatorRole,
      location,
      remark
    });
    return garment;
  },

  batchUpdateStatus(garmentIds: ID[], status: GarmentStatus, operatorId?: ID, operatorRole?: UserRole, batchId?: ID, remark?: string): GarmentItem[] {
    const result: GarmentItem[] = [];
    for (const id of garmentIds) {
      const garment = this.updateStatus(id, status, operatorId, operatorRole, undefined, remark);
      if (garment) {
        if (batchId) garment.batchId = batchId;
        result.push(garment);
      }
    }
    return result;
  },

  setTagNumber(garmentId: ID, tagNumber: string): GarmentItem | undefined {
    const garment = garmentItems.get(garmentId);
    if (!garment) return undefined;
    garment.tagNumber = tagNumber;
    return garment;
  },

  setLocation(garmentId: ID, factoryId?: ID, storeId?: ID): GarmentItem | undefined {
    const garment = garmentItems.get(garmentId);
    if (!garment) return undefined;
    garment.currentFactoryId = factoryId;
    garment.currentStoreId = storeId;
    return garment;
  },

  addPhoto(garmentId: ID, photo: GarmentItem['photos'][number]): GarmentItem | undefined {
    const garment = garmentItems.get(garmentId);
    if (!garment) return undefined;
    garment.photos.push(photo);
    return garment;
  },

  updateFinalPrice(garmentId: ID, price: number): GarmentItem | undefined {
    const garment = garmentItems.get(garmentId);
    if (!garment) return undefined;
    garment.finalPrice = price;
    return garment;
  }
};

export const PaymentRepository = {
  save(record: PaymentRecord): PaymentRecord {
    paymentRecords.set(record.id, record);
    const order = orders.get(record.orderId);
    if (order) {
      const idx = order.paymentRecords.findIndex(p => p.id === record.id);
      if (idx >= 0) {
        order.paymentRecords[idx] = record;
      } else {
        order.paymentRecords.push(record);
      }
    }
    return record;
  },

  findById(id: ID): PaymentRecord | undefined {
    return paymentRecords.get(id);
  },

  findByOrderId(orderId: ID): PaymentRecord[] {
    return Array.from(paymentRecords.values()).filter(p => p.orderId === orderId);
  },

  findByUserId(userId: ID): PaymentRecord[] {
    return Array.from(paymentRecords.values()).filter(p => p.userId === userId);
  },

  updateStatus(id: ID, status: PaymentStatus, paidAt?: Date, refundedAt?: Date): PaymentRecord | undefined {
    const record = paymentRecords.get(id);
    if (!record) return undefined;
    record.status = status;
    if (paidAt) record.paidAt = paidAt;
    if (refundedAt) record.refundedAt = refundedAt;
    return record;
  }
};

export const ReviewRepository = {
  save(review: OrderReview): OrderReview {
    reviews.set(review.id, review);
    const order = orders.get(review.orderId);
    if (order) {
      order.review = review;
    }
    return review;
  },

  findById(id: ID): OrderReview | undefined {
    return reviews.get(id);
  },

  findByOrderId(orderId: ID): OrderReview | undefined {
    return reviews.get(orderId);
  },

  findByUserId(userId: ID): OrderReview[] {
    return Array.from(reviews.values()).filter(r => r.userId === userId);
  }
};

export function createNewId(): ID {
  return uuidv4();
}
