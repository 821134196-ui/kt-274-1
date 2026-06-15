import { BaseEntity, ClothingCategory, ClothingMaterial, WashProcess, OrderStatus, GarmentStatus, PaymentMethod, PaymentStatus, UserRole, MembershipLevel, CouponType, CouponStatus, ExceptionType, ExceptionStatus, CompensationType, UrgencyLevel, TaskStatus, TaskType, ID } from './enums';
export interface User extends BaseEntity {
    phone: string;
    nickname?: string;
    avatar?: string;
    role: UserRole;
    membership: Membership;
    addressIds: ID[];
    defaultAddressId?: ID;
}
export interface Address extends BaseEntity {
    userId: ID;
    name: string;
    phone: string;
    province: string;
    city: string;
    district: string;
    detail: string;
    longitude?: number;
    latitude?: number;
    isDefault: boolean;
    tag?: string;
}
export interface Membership extends BaseEntity {
    userId: ID;
    level: MembershipLevel;
    discountRate: number;
    points: number;
    storedValue: number;
    timesCards: TimesCard[];
}
export interface TimesCard extends BaseEntity {
    membershipId: ID;
    name: string;
    totalTimes: number;
    usedTimes: number;
    applicableCategories: ClothingCategory[];
    applicableProcesses: WashProcess[];
    expireDate: Date;
}
export interface Coupon extends BaseEntity {
    userId: ID;
    type: CouponType;
    code: string;
    name: string;
    discountRate?: number;
    fixedAmount?: number;
    minOrderAmount?: number;
    applicableCategories?: ClothingCategory[];
    applicableProcesses?: WashProcess[];
    status: CouponStatus;
    expireDate: Date;
    usedOrderId?: ID;
}
export interface GarmentItem extends BaseEntity {
    orderId: ID;
    category: ClothingCategory;
    material: ClothingMaterial;
    processes: WashProcess[];
    quantity: number;
    unitPrice: number;
    tagNumber?: string;
    batchId?: ID;
    status: GarmentStatus;
    statusHistory: GarmentStatusRecord[];
    photos: GarmentPhoto[];
    exceptions: GarmentException[];
    currentFactoryId?: ID;
    currentStoreId?: ID;
    estimatedPrice: number;
    finalPrice: number;
    priceAdjustment?: PriceAdjustment;
    brand?: string;
    color?: string;
    description?: string;
}
export interface GarmentStatusRecord {
    status: GarmentStatus;
    timestamp: Date;
    operatorId?: ID;
    operatorRole?: UserRole;
    location?: string;
    remark?: string;
}
export interface GarmentPhoto {
    id: ID;
    url: string;
    type: 'pickup' | 'factory_check' | 'stain' | 'damage' | 'color_fading' | 'washed' | 'delivered';
    timestamp: Date;
    uploaderId?: ID;
    remark?: string;
}
export interface GarmentException extends BaseEntity {
    garmentId: ID;
    type: ExceptionType;
    status: ExceptionStatus;
    description: string;
    photos: string[];
    reportedBy: ID;
    reportedAt: Date;
    customerConfirmed?: boolean;
    customerConfirmedAt?: Date;
    additionalCost?: number;
    newProcesses?: WashProcess[];
    compensation?: Compensation;
    resolution?: string;
}
export interface Compensation extends BaseEntity {
    exceptionId: ID;
    type: CompensationType;
    amount?: number;
    couponId?: ID;
    description: string;
    approvedBy?: ID;
    approvedAt?: Date;
    paidAt?: Date;
}
export interface PriceAdjustment extends BaseEntity {
    garmentId: ID;
    orderId: ID;
    originalPrice: number;
    adjustedPrice: number;
    difference: number;
    reason: string;
    approvedBy?: ID;
    approvedAt?: Date;
    customerConfirmed: boolean;
    customerConfirmedAt?: Date;
    paid: boolean;
    paidAt?: Date;
}
export interface OrderPricing {
    subTotal: number;
    memberDiscount: number;
    couponDiscount: number;
    urgentFee: number;
    deliveryFee: number;
    pickupFee: number;
    totalAmount: number;
    paidAmount: number;
    pendingAmount: number;
    priceAdjustments: PriceAdjustment[];
}
export interface TimeSlot {
    date: string;
    startTime: string;
    endTime: string;
    capacity: number;
    booked: number;
}
export interface Appointment extends BaseEntity {
    orderId: ID;
    type: 'pickup' | 'delivery';
    addressId: ID;
    timeSlot: TimeSlot;
    riderId?: ID;
    status: TaskStatus;
    actualTime?: Date;
    photos: string[];
    remark?: string;
    rescheduledFrom?: ID;
    rescheduleCount: number;
}
export interface RiderTask extends BaseEntity {
    riderId: ID;
    orderId: ID;
    appointmentId: ID;
    type: TaskType;
    status: TaskStatus;
    pickupAddressId?: ID;
    deliveryAddressId?: ID;
    assignedAt?: Date;
    acceptedAt?: Date;
    startedAt?: Date;
    completedAt?: Date;
    cancelledAt?: Date;
    currentLocation?: {
        longitude: number;
        latitude: number;
        timestamp: Date;
    };
    routePoints?: Array<{
        longitude: number;
        latitude: number;
        timestamp: Date;
    }>;
}
export interface Factory extends BaseEntity {
    name: string;
    code: string;
    address: string;
    province: string;
    city: string;
    district: string;
    longitude?: number;
    latitude?: number;
    capacity: number;
    currentLoad: number;
    workerIds: ID[];
}
export interface Batch extends BaseEntity {
    factoryId: ID;
    code: string;
    garmentIds: ID[];
    process: WashProcess;
    startedAt?: Date;
    completedAt?: Date;
    operatorId?: ID;
    status: 'pending' | 'processing' | 'completed';
}
export interface Store extends BaseEntity {
    name: string;
    code: string;
    address: string;
    province: string;
    city: string;
    district: string;
    longitude?: number;
    latitude?: number;
    managerId?: ID;
    workerIds: ID[];
}
export interface PaymentRecord extends BaseEntity {
    orderId: ID;
    userId: ID;
    amount: number;
    method: PaymentMethod;
    status: PaymentStatus;
    transactionNo?: string;
    paidAt?: Date;
    refundedAt?: Date;
    remark?: string;
    relatedPaymentId?: ID;
}
export interface OrderReview extends BaseEntity {
    orderId: ID;
    userId: ID;
    rating: number;
    content?: string;
    photos?: string[];
    garments: Array<{
        garmentId: ID;
        rating: number;
        comment?: string;
    }>;
}
export interface ReconciliationRecord extends BaseEntity {
    storeId?: ID;
    factoryId?: ID;
    date: string;
    orderCount: number;
    garmentCount: number;
    totalAmount: number;
    paidAmount: number;
    pendingAmount: number;
    refundedAmount: number;
    details: ReconciliationDetail[];
}
export interface ReconciliationDetail {
    orderId: ID;
    garmentCount: number;
    amount: number;
    status: string;
    paymentStatus: PaymentStatus;
}
export interface Order extends BaseEntity {
    orderNo: string;
    userId: ID;
    status: OrderStatus;
    statusHistory: Array<{
        status: OrderStatus;
        timestamp: Date;
        operatorId?: ID;
        remark?: string;
    }>;
    garments: GarmentItem[];
    pricing: OrderPricing;
    pickupAppointment?: Appointment;
    deliveryAppointment?: Appointment;
    riderTasks: RiderTask[];
    urgency: UrgencyLevel;
    couponId?: ID;
    paymentMethod: PaymentMethod;
    paymentRecords: PaymentRecord[];
    factoryId?: ID;
    storeId?: ID;
    customerRemark?: string;
    review?: OrderReview;
    expectedDeliveryDate?: Date;
    actualDeliveryDate?: Date;
}
//# sourceMappingURL=types.d.ts.map