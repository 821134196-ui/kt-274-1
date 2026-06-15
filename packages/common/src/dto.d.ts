import { ClothingCategory, ClothingMaterial, WashProcess, OrderStatus, GarmentStatus, PaymentMethod, TaskType, TaskStatus, UserRole, MembershipLevel, CouponType, ExceptionType, UrgencyLevel, ID } from './enums';
export interface ApiResponse<T = void> {
    code: number;
    message: string;
    data?: T;
    timestamp: Date;
}
export interface PageRequest {
    page: number;
    pageSize: number;
}
export interface PageResponse<T> {
    list: T[];
    total: number;
    page: number;
    pageSize: number;
}
export interface LoginRequest {
    phone: string;
    code: string;
    role: UserRole;
}
export interface LoginResponse {
    token: string;
    userId: ID;
    role: UserRole;
}
export interface CreateAddressRequest {
    name: string;
    phone: string;
    province: string;
    city: string;
    district: string;
    detail: string;
    longitude?: number;
    latitude?: number;
    isDefault?: boolean;
    tag?: string;
}
export interface UpdateAddressRequest extends Partial<CreateAddressRequest> {
    id: ID;
}
export interface GarmentItemRequest {
    category: ClothingCategory;
    material: ClothingMaterial;
    processes: WashProcess[];
    quantity: number;
    brand?: string;
    color?: string;
    description?: string;
}
export interface EstimatePriceRequest {
    garments: GarmentItemRequest[];
    urgency: UrgencyLevel;
    couponId?: ID;
    userId?: ID;
    hasPickup: boolean;
    hasDelivery: boolean;
}
export interface EstimatePriceResponse {
    subTotal: number;
    memberDiscount: number;
    couponDiscount: number;
    urgentFee: number;
    deliveryFee: number;
    pickupFee: number;
    totalAmount: number;
    itemBreakdown: Array<{
        category: ClothingCategory;
        material: ClothingMaterial;
        processes: WashProcess[];
        quantity: number;
        unitPrice: number;
        subtotal: number;
    }>;
}
export interface CreateOrderRequest {
    garments: GarmentItemRequest[];
    urgency: UrgencyLevel;
    couponId?: ID;
    paymentMethod: PaymentMethod;
    pickupAppointment: {
        addressId: ID;
        timeSlot: {
            date: string;
            startTime: string;
            endTime: string;
        };
    };
    deliveryAppointment: {
        addressId: ID;
        timeSlot: {
            date: string;
            startTime: string;
            endTime: string;
        };
    };
    customerRemark?: string;
}
export interface CreateOrderResponse {
    orderId: ID;
    orderNo: string;
    totalAmount: number;
    paymentStatus: string;
}
export interface QueryOrdersRequest extends PageRequest {
    status?: OrderStatus;
    startDate?: string;
    endDate?: string;
}
export interface OrderDetailResponse {
    id: ID;
    orderNo: string;
    status: OrderStatus;
    statusHistory: Array<{
        status: OrderStatus;
        timestamp: Date;
        remark?: string;
    }>;
    garments: Array<{
        id: ID;
        category: ClothingCategory;
        material: ClothingMaterial;
        processes: WashProcess[];
        quantity: number;
        unitPrice: number;
        estimatedPrice: number;
        finalPrice: number;
        status: GarmentStatus;
        tagNumber?: string;
        statusHistory: Array<{
            status: GarmentStatus;
            timestamp: Date;
            remark?: string;
        }>;
        photos: Array<{
            url: string;
            type: string;
            timestamp: Date;
        }>;
    }>;
    pricing: {
        subTotal: number;
        memberDiscount: number;
        couponDiscount: number;
        urgentFee: number;
        deliveryFee: number;
        pickupFee: number;
        totalAmount: number;
        paidAmount: number;
        pendingAmount: number;
    };
    pickupAppointment?: {
        address: string;
        timeSlot: string;
        status: TaskStatus;
        riderName?: string;
        riderPhone?: string;
    };
    deliveryAppointment?: {
        address: string;
        timeSlot: string;
        status: TaskStatus;
        riderName?: string;
        riderPhone?: string;
    };
    urgency: UrgencyLevel;
    createdAt: Date;
    expectedDeliveryDate?: Date;
}
export interface CancelOrderRequest {
    orderId: ID;
    reason: string;
}
export interface RescheduleAppointmentRequest {
    appointmentId: ID;
    timeSlot: {
        date: string;
        startTime: string;
        endTime: string;
    };
    reason?: string;
}
export interface AvailableTimeSlotsRequest {
    type: 'pickup' | 'delivery';
    date?: string;
    startDate?: string;
    endDate?: string;
}
export interface AvailableTimeSlotsResponse {
    date: string;
    slots: Array<{
        startTime: string;
        endTime: string;
        available: boolean;
        capacity: number;
        booked: number;
    }>;
}
export interface AcceptTaskRequest {
    taskId: ID;
}
export interface CompleteTaskRequest {
    taskId: ID;
    photos?: string[];
    remark?: string;
}
export interface UpdateTaskLocationRequest {
    taskId: ID;
    longitude: number;
    latitude: number;
}
export interface RiderTaskResponse {
    id: ID;
    orderId: ID;
    orderNo: string;
    type: TaskType;
    status: TaskStatus;
    address: string;
    contactName: string;
    contactPhone: string;
    timeSlot: string;
    garmentCount: number;
    estimatedAmount?: number;
    assignedAt?: Date;
}
export interface FactoryCheckInRequest {
    orderId: ID;
    garments: Array<{
        garmentId: ID;
        tagNumber: string;
        photos?: string[];
        remark?: string;
    }>;
    batchCode?: string;
}
export interface UpdateGarmentStatusRequest {
    garmentId: ID;
    status: GarmentStatus;
    batchId?: ID;
    remark?: string;
}
export interface BatchUpdateGarmentStatusRequest {
    garmentIds: ID[];
    status: GarmentStatus;
    batchId?: ID;
    remark?: string;
}
export interface CreateBatchRequest {
    factoryId: ID;
    process: WashProcess;
    garmentIds: ID[];
}
export interface ReportExceptionRequest {
    garmentId: ID;
    type: ExceptionType;
    description: string;
    photos: string[];
    additionalCost?: number;
    newProcesses?: WashProcess[];
}
export interface ConfirmExceptionRequest {
    exceptionId: ID;
    confirmed: boolean;
    remark?: string;
}
export interface RequestCompensationRequest {
    exceptionId: ID;
    type: 'refund' | 'stored_value' | 'coupon';
    amount?: number;
    description: string;
}
export interface PayRequest {
    orderId: ID;
    amount?: number;
    method: PaymentMethod;
}
export interface PayResponse {
    paymentId: ID;
    paymentUrl?: string;
    status: string;
}
export interface RefundRequest {
    orderId: ID;
    amount: number;
    reason: string;
}
export interface RechargeRequest {
    amount: number;
    method: PaymentMethod;
}
export interface PurchaseTimesCardRequest {
    cardTemplateId: ID;
    method: PaymentMethod;
}
export interface MembershipInfoResponse {
    level: MembershipLevel;
    discountRate: number;
    points: number;
    storedValue: number;
    timesCards: Array<{
        id: ID;
        name: string;
        totalTimes: number;
        usedTimes: number;
        expireDate: Date;
    }>;
    coupons: Array<{
        id: ID;
        name: string;
        type: CouponType;
        discountRate?: number;
        fixedAmount?: number;
        expireDate: Date;
    }>;
}
export interface CreateReviewRequest {
    orderId: ID;
    rating: number;
    content?: string;
    photos?: string[];
    garments: Array<{
        garmentId: ID;
        rating: number;
        comment?: string;
    }>;
}
export interface StoreSortRequest {
    garmentIds: ID[];
    targetStoreId: ID;
}
export interface StoreDailyTaskResponse {
    date: string;
    totalTasks: number;
    completedTasks: number;
    pendingTasks: number;
    garmentsInStore: number;
    garmentsToSort: number;
    garmentsToShip: number;
}
export interface ReconciliationRequest {
    storeId?: ID;
    factoryId?: ID;
    date: string;
}
export interface ReconciliationResponse {
    date: string;
    orderCount: number;
    garmentCount: number;
    totalAmount: number;
    paidAmount: number;
    pendingAmount: number;
    refundedAmount: number;
}
export interface PriceListResponse {
    categories: Array<{
        category: ClothingCategory;
        name: string;
        materials: Array<{
            material: ClothingMaterial;
            name: string;
            processes: Array<{
                process: WashProcess;
                name: string;
                price: number;
                durationHours: number;
            }>;
        }>;
    }>;
}
//# sourceMappingURL=dto.d.ts.map