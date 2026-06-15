export var ClothingCategory;
(function (ClothingCategory) {
    ClothingCategory["SHIRT"] = "shirt";
    ClothingCategory["T_SHIRT"] = "t_shirt";
    ClothingCategory["SUIT"] = "suit";
    ClothingCategory["COAT"] = "coat";
    ClothingCategory["JACKET"] = "jacket";
    ClothingCategory["TROUSERS"] = "trousers";
    ClothingCategory["SKIRT"] = "skirt";
    ClothingCategory["DRESS"] = "dress";
    ClothingCategory["SWEATER"] = "sweater";
    ClothingCategory["UNDERWEAR"] = "underwear";
    ClothingCategory["SOCKS"] = "socks";
    ClothingCategory["BED_SHEET"] = "bed_sheet";
    ClothingCategory["QUILT_COVER"] = "quilt_cover";
    ClothingCategory["PILLOWCASE"] = "pillowcase";
    ClothingCategory["CURTAIN"] = "curtain";
    ClothingCategory["DOWN_JACKET"] = "down_jacket";
    ClothingCategory["LEATHER"] = "leather";
    ClothingCategory["WOOL"] = "wool";
    ClothingCategory["SILK"] = "silk";
    ClothingCategory["OTHER"] = "other";
})(ClothingCategory || (ClothingCategory = {}));
export var ClothingMaterial;
(function (ClothingMaterial) {
    ClothingMaterial["COTTON"] = "cotton";
    ClothingMaterial["POLYESTER"] = "polyester";
    ClothingMaterial["WOOL"] = "wool";
    ClothingMaterial["SILK"] = "silk";
    ClothingMaterial["LINEN"] = "linen";
    ClothingMaterial["NYLON"] = "nylon";
    ClothingMaterial["SPANDEX"] = "spandex";
    ClothingMaterial["LEATHER"] = "leather";
    ClothingMaterial["DOWN"] = "down";
    ClothingMaterial["CASHMERE"] = "cashmere";
    ClothingMaterial["MIXED"] = "mixed";
    ClothingMaterial["UNKNOWN"] = "unknown";
})(ClothingMaterial || (ClothingMaterial = {}));
export var WashProcess;
(function (WashProcess) {
    WashProcess["WATER_WASH"] = "water_wash";
    WashProcess["DRY_CLEAN"] = "dry_clean";
    WashProcess["IRON"] = "iron";
    WashProcess["CARE"] = "care";
    WashProcess["STAIN_REMOVAL"] = "stain_removal";
    WashProcess["BLEACH"] = "bleach";
    WashProcess["COLOR_FIX"] = "color_fix";
    WashProcess["LEATHER_CARE"] = "leather_care";
    WashProcess["DOWN_CARE"] = "down_care";
})(WashProcess || (WashProcess = {}));
export var OrderStatus;
(function (OrderStatus) {
    OrderStatus["PENDING_PAYMENT"] = "pending_payment";
    OrderStatus["PAID"] = "paid";
    OrderStatus["PENDING_PICKUP"] = "pending_pickup";
    OrderStatus["PICKUP_ASSIGNED"] = "pickup_assigned";
    OrderStatus["PICKUP_IN_PROGRESS"] = "pickup_in_progress";
    OrderStatus["PICKED_UP"] = "picked_up";
    OrderStatus["ARRIVED_FACTORY"] = "arrived_factory";
    OrderStatus["FACTORY_CHECKED"] = "factory_checked";
    OrderStatus["WASHING"] = "washing";
    OrderStatus["IRONING"] = "ironing";
    OrderStatus["QUALITY_CHECK"] = "quality_check";
    OrderStatus["READY_FOR_DELIVERY"] = "ready_for_delivery";
    OrderStatus["DELIVERY_ASSIGNED"] = "delivery_assigned";
    OrderStatus["DELIVERY_IN_PROGRESS"] = "delivery_in_progress";
    OrderStatus["DELIVERED"] = "delivered";
    OrderStatus["COMPLETED"] = "completed";
    OrderStatus["CANCELLED"] = "cancelled";
    OrderStatus["EXCEPTION"] = "exception";
})(OrderStatus || (OrderStatus = {}));
export var GarmentStatus;
(function (GarmentStatus) {
    GarmentStatus["PENDING_CHECK"] = "pending_check";
    GarmentStatus["CHECKED_IN"] = "checked_in";
    GarmentStatus["PENDING_WASH"] = "pending_wash";
    GarmentStatus["WASHING"] = "washing";
    GarmentStatus["WASHED"] = "washed";
    GarmentStatus["PENDING_IRON"] = "pending_iron";
    GarmentStatus["IRONING"] = "ironing";
    GarmentStatus["IRONED"] = "ironed";
    GarmentStatus["QUALITY_CHECK"] = "quality_check";
    GarmentStatus["QUALITY_PASSED"] = "quality_passed";
    GarmentStatus["QUALITY_FAILED"] = "quality_failed";
    GarmentStatus["PACKED"] = "packed";
    GarmentStatus["READY_FOR_DELIVERY"] = "ready_for_delivery";
    GarmentStatus["OUT_FOR_DELIVERY"] = "out_for_delivery";
    GarmentStatus["DELIVERED"] = "delivered";
    GarmentStatus["LOST"] = "lost";
    GarmentStatus["DAMAGED"] = "damaged";
})(GarmentStatus || (GarmentStatus = {}));
export var PaymentMethod;
(function (PaymentMethod) {
    PaymentMethod["PREPAID"] = "prepaid";
    PaymentMethod["POSTPAID"] = "postpaid";
    PaymentMethod["MEMBERSHIP"] = "membership";
    PaymentMethod["STORED_VALUE"] = "stored_value";
    PaymentMethod["TIMES_CARD"] = "times_card";
})(PaymentMethod || (PaymentMethod = {}));
export var PaymentStatus;
(function (PaymentStatus) {
    PaymentStatus["PENDING"] = "pending";
    PaymentStatus["PAID"] = "paid";
    PaymentStatus["PARTIAL_PAID"] = "partial_paid";
    PaymentStatus["REFUNDED"] = "refunded";
    PaymentStatus["PARTIAL_REFUNDED"] = "partial_refunded";
    PaymentStatus["FAILED"] = "failed";
})(PaymentStatus || (PaymentStatus = {}));
export var TaskStatus;
(function (TaskStatus) {
    TaskStatus["PENDING"] = "pending";
    TaskStatus["ACCEPTED"] = "accepted";
    TaskStatus["IN_PROGRESS"] = "in_progress";
    TaskStatus["COMPLETED"] = "completed";
    TaskStatus["CANCELLED"] = "cancelled";
    TaskStatus["FAILED"] = "failed";
})(TaskStatus || (TaskStatus = {}));
export var TaskType;
(function (TaskType) {
    TaskType["PICKUP"] = "pickup";
    TaskType["DELIVERY"] = "delivery";
})(TaskType || (TaskType = {}));
export var UserRole;
(function (UserRole) {
    UserRole["CUSTOMER"] = "customer";
    UserRole["RIDER"] = "rider";
    UserRole["FACTORY_WORKER"] = "factory_worker";
    UserRole["STORE_MANAGER"] = "store_manager";
    UserRole["ADMIN"] = "admin";
})(UserRole || (UserRole = {}));
export var MembershipLevel;
(function (MembershipLevel) {
    MembershipLevel["NORMAL"] = "normal";
    MembershipLevel["BRONZE"] = "bronze";
    MembershipLevel["SILVER"] = "silver";
    MembershipLevel["GOLD"] = "gold";
    MembershipLevel["PLATINUM"] = "platinum";
})(MembershipLevel || (MembershipLevel = {}));
export var CouponType;
(function (CouponType) {
    CouponType["DISCOUNT"] = "discount";
    CouponType["FIXED_AMOUNT"] = "fixed_amount";
    CouponType["FREE_SHIPPING"] = "free_shipping";
    CouponType["FIRST_ORDER"] = "first_order";
})(CouponType || (CouponType = {}));
export var CouponStatus;
(function (CouponStatus) {
    CouponStatus["ACTIVE"] = "active";
    CouponStatus["USED"] = "used";
    CouponStatus["EXPIRED"] = "expired";
})(CouponStatus || (CouponStatus = {}));
export var ExceptionType;
(function (ExceptionType) {
    ExceptionType["STAIN"] = "stain";
    ExceptionType["DAMAGE"] = "damage";
    ExceptionType["COLOR_FADING"] = "color_fading";
    ExceptionType["LOST"] = "lost";
    ExceptionType["PROCESS_UPGRADE"] = "process_upgrade";
    ExceptionType["OTHER"] = "other";
})(ExceptionType || (ExceptionType = {}));
export var ExceptionStatus;
(function (ExceptionStatus) {
    ExceptionStatus["REPORTED"] = "reported";
    ExceptionStatus["PENDING_CONFIRM"] = "pending_confirm";
    ExceptionStatus["CONFIRMED"] = "confirmed";
    ExceptionStatus["RESOLVED"] = "resolved";
    ExceptionStatus["REJECTED"] = "rejected";
})(ExceptionStatus || (ExceptionStatus = {}));
export var CompensationType;
(function (CompensationType) {
    CompensationType["REFUND"] = "refund";
    CompensationType["STORED_VALUE"] = "stored_value";
    CompensationType["COUPON"] = "coupon";
    CompensationType["REPLACE"] = "replace";
})(CompensationType || (CompensationType = {}));
export var UrgencyLevel;
(function (UrgencyLevel) {
    UrgencyLevel["NORMAL"] = "normal";
    UrgencyLevel["URGENT"] = "urgent";
    UrgencyLevel["SUPER_URGENT"] = "super_urgent";
})(UrgencyLevel || (UrgencyLevel = {}));
//# sourceMappingURL=enums.js.map