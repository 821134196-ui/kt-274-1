export declare enum ClothingCategory {
    SHIRT = "shirt",
    T_SHIRT = "t_shirt",
    SUIT = "suit",
    COAT = "coat",
    JACKET = "jacket",
    TROUSERS = "trousers",
    SKIRT = "skirt",
    DRESS = "dress",
    SWEATER = "sweater",
    UNDERWEAR = "underwear",
    SOCKS = "socks",
    BED_SHEET = "bed_sheet",
    QUILT_COVER = "quilt_cover",
    PILLOWCASE = "pillowcase",
    CURTAIN = "curtain",
    DOWN_JACKET = "down_jacket",
    LEATHER = "leather",
    WOOL = "wool",
    SILK = "silk",
    OTHER = "other"
}
export declare enum ClothingMaterial {
    COTTON = "cotton",
    POLYESTER = "polyester",
    WOOL = "wool",
    SILK = "silk",
    LINEN = "linen",
    NYLON = "nylon",
    SPANDEX = "spandex",
    LEATHER = "leather",
    DOWN = "down",
    CASHMERE = "cashmere",
    MIXED = "mixed",
    UNKNOWN = "unknown"
}
export declare enum WashProcess {
    WATER_WASH = "water_wash",
    DRY_CLEAN = "dry_clean",
    IRON = "iron",
    CARE = "care",
    STAIN_REMOVAL = "stain_removal",
    BLEACH = "bleach",
    COLOR_FIX = "color_fix",
    LEATHER_CARE = "leather_care",
    DOWN_CARE = "down_care"
}
export declare enum OrderStatus {
    PENDING_PAYMENT = "pending_payment",
    PAID = "paid",
    PENDING_PICKUP = "pending_pickup",
    PICKUP_ASSIGNED = "pickup_assigned",
    PICKUP_IN_PROGRESS = "pickup_in_progress",
    PICKED_UP = "picked_up",
    ARRIVED_FACTORY = "arrived_factory",
    FACTORY_CHECKED = "factory_checked",
    WASHING = "washing",
    IRONING = "ironing",
    QUALITY_CHECK = "quality_check",
    READY_FOR_DELIVERY = "ready_for_delivery",
    DELIVERY_ASSIGNED = "delivery_assigned",
    DELIVERY_IN_PROGRESS = "delivery_in_progress",
    DELIVERED = "delivered",
    COMPLETED = "completed",
    CANCELLED = "cancelled",
    EXCEPTION = "exception"
}
export declare enum GarmentStatus {
    PENDING_CHECK = "pending_check",
    CHECKED_IN = "checked_in",
    PENDING_WASH = "pending_wash",
    WASHING = "washing",
    WASHED = "washed",
    PENDING_IRON = "pending_iron",
    IRONING = "ironing",
    IRONED = "ironed",
    QUALITY_CHECK = "quality_check",
    QUALITY_PASSED = "quality_passed",
    QUALITY_FAILED = "quality_failed",
    PACKED = "packed",
    READY_FOR_DELIVERY = "ready_for_delivery",
    OUT_FOR_DELIVERY = "out_for_delivery",
    DELIVERED = "delivered",
    LOST = "lost",
    DAMAGED = "damaged"
}
export declare enum PaymentMethod {
    PREPAID = "prepaid",
    POSTPAID = "postpaid",
    MEMBERSHIP = "membership",
    STORED_VALUE = "stored_value",
    TIMES_CARD = "times_card"
}
export declare enum PaymentStatus {
    PENDING = "pending",
    PAID = "paid",
    PARTIAL_PAID = "partial_paid",
    REFUNDED = "refunded",
    PARTIAL_REFUNDED = "partial_refunded",
    FAILED = "failed"
}
export declare enum TaskStatus {
    PENDING = "pending",
    ACCEPTED = "accepted",
    IN_PROGRESS = "in_progress",
    COMPLETED = "completed",
    CANCELLED = "cancelled",
    FAILED = "failed"
}
export declare enum TaskType {
    PICKUP = "pickup",
    DELIVERY = "delivery"
}
export declare enum UserRole {
    CUSTOMER = "customer",
    RIDER = "rider",
    FACTORY_WORKER = "factory_worker",
    STORE_MANAGER = "store_manager",
    ADMIN = "admin"
}
export declare enum MembershipLevel {
    NORMAL = "normal",
    BRONZE = "bronze",
    SILVER = "silver",
    GOLD = "gold",
    PLATINUM = "platinum"
}
export declare enum CouponType {
    DISCOUNT = "discount",
    FIXED_AMOUNT = "fixed_amount",
    FREE_SHIPPING = "free_shipping",
    FIRST_ORDER = "first_order"
}
export declare enum CouponStatus {
    ACTIVE = "active",
    USED = "used",
    EXPIRED = "expired"
}
export declare enum ExceptionType {
    STAIN = "stain",
    DAMAGE = "damage",
    COLOR_FADING = "color_fading",
    LOST = "lost",
    PROCESS_UPGRADE = "process_upgrade",
    OTHER = "other"
}
export declare enum ExceptionStatus {
    REPORTED = "reported",
    PENDING_CONFIRM = "pending_confirm",
    CONFIRMED = "confirmed",
    RESOLVED = "resolved",
    REJECTED = "rejected"
}
export declare enum CompensationType {
    REFUND = "refund",
    STORED_VALUE = "stored_value",
    COUPON = "coupon",
    REPLACE = "replace"
}
export declare enum UrgencyLevel {
    NORMAL = "normal",
    URGENT = "urgent",
    SUPER_URGENT = "super_urgent"
}
export type ID = string;
export interface Timestamp {
    createdAt: Date;
    updatedAt: Date;
}
export interface BaseEntity extends Timestamp {
    id: ID;
}
//# sourceMappingURL=enums.d.ts.map