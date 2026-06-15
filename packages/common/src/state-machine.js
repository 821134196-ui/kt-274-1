import { OrderStatus, GarmentStatus } from './enums';
export const ORDER_STATUS_TRANSITIONS = {
    [OrderStatus.PENDING_PAYMENT]: [OrderStatus.PAID, OrderStatus.CANCELLED],
    [OrderStatus.PAID]: [OrderStatus.PENDING_PICKUP, OrderStatus.CANCELLED],
    [OrderStatus.PENDING_PICKUP]: [OrderStatus.PICKUP_ASSIGNED, OrderStatus.CANCELLED],
    [OrderStatus.PICKUP_ASSIGNED]: [OrderStatus.PICKUP_IN_PROGRESS, OrderStatus.PENDING_PICKUP],
    [OrderStatus.PICKUP_IN_PROGRESS]: [OrderStatus.PICKED_UP, OrderStatus.PICKUP_ASSIGNED],
    [OrderStatus.PICKED_UP]: [OrderStatus.ARRIVED_FACTORY, OrderStatus.EXCEPTION],
    [OrderStatus.ARRIVED_FACTORY]: [OrderStatus.FACTORY_CHECKED, OrderStatus.EXCEPTION],
    [OrderStatus.FACTORY_CHECKED]: [OrderStatus.WASHING, OrderStatus.EXCEPTION],
    [OrderStatus.WASHING]: [OrderStatus.IRONING, OrderStatus.EXCEPTION],
    [OrderStatus.IRONING]: [OrderStatus.QUALITY_CHECK, OrderStatus.EXCEPTION],
    [OrderStatus.QUALITY_CHECK]: [OrderStatus.READY_FOR_DELIVERY, OrderStatus.WASHING, OrderStatus.EXCEPTION],
    [OrderStatus.READY_FOR_DELIVERY]: [OrderStatus.DELIVERY_ASSIGNED, OrderStatus.EXCEPTION],
    [OrderStatus.DELIVERY_ASSIGNED]: [OrderStatus.DELIVERY_IN_PROGRESS, OrderStatus.READY_FOR_DELIVERY],
    [OrderStatus.DELIVERY_IN_PROGRESS]: [OrderStatus.DELIVERED, OrderStatus.DELIVERY_ASSIGNED],
    [OrderStatus.DELIVERED]: [OrderStatus.COMPLETED, OrderStatus.EXCEPTION],
    [OrderStatus.COMPLETED]: [],
    [OrderStatus.CANCELLED]: [],
    [OrderStatus.EXCEPTION]: [
        OrderStatus.FACTORY_CHECKED,
        OrderStatus.WASHING,
        OrderStatus.IRONING,
        OrderStatus.QUALITY_CHECK,
        OrderStatus.READY_FOR_DELIVERY,
        OrderStatus.CANCELLED
    ]
};
export const GARMENT_STATUS_TRANSITIONS = {
    [GarmentStatus.PENDING_CHECK]: [GarmentStatus.CHECKED_IN, GarmentStatus.LOST, GarmentStatus.DAMAGED],
    [GarmentStatus.CHECKED_IN]: [GarmentStatus.PENDING_WASH, GarmentStatus.LOST, GarmentStatus.DAMAGED],
    [GarmentStatus.PENDING_WASH]: [GarmentStatus.WASHING, GarmentStatus.LOST, GarmentStatus.DAMAGED],
    [GarmentStatus.WASHING]: [GarmentStatus.WASHED, GarmentStatus.DAMAGED, GarmentStatus.LOST],
    [GarmentStatus.WASHED]: [GarmentStatus.PENDING_IRON, GarmentStatus.LOST, GarmentStatus.DAMAGED],
    [GarmentStatus.PENDING_IRON]: [GarmentStatus.IRONING, GarmentStatus.LOST, GarmentStatus.DAMAGED],
    [GarmentStatus.IRONING]: [GarmentStatus.IRONED, GarmentStatus.DAMAGED, GarmentStatus.LOST],
    [GarmentStatus.IRONED]: [GarmentStatus.QUALITY_CHECK, GarmentStatus.LOST, GarmentStatus.DAMAGED],
    [GarmentStatus.QUALITY_CHECK]: [
        GarmentStatus.QUALITY_PASSED,
        GarmentStatus.QUALITY_FAILED,
        GarmentStatus.DAMAGED,
        GarmentStatus.LOST
    ],
    [GarmentStatus.QUALITY_PASSED]: [GarmentStatus.PACKED, GarmentStatus.LOST, GarmentStatus.DAMAGED],
    [GarmentStatus.QUALITY_FAILED]: [
        GarmentStatus.PENDING_WASH,
        GarmentStatus.PENDING_IRON,
        GarmentStatus.DAMAGED,
        GarmentStatus.LOST
    ],
    [GarmentStatus.PACKED]: [GarmentStatus.READY_FOR_DELIVERY, GarmentStatus.LOST, GarmentStatus.DAMAGED],
    [GarmentStatus.READY_FOR_DELIVERY]: [GarmentStatus.OUT_FOR_DELIVERY, GarmentStatus.LOST, GarmentStatus.DAMAGED],
    [GarmentStatus.OUT_FOR_DELIVERY]: [GarmentStatus.DELIVERED, GarmentStatus.LOST, GarmentStatus.DAMAGED],
    [GarmentStatus.DELIVERED]: [],
    [GarmentStatus.LOST]: [],
    [GarmentStatus.DAMAGED]: [GarmentStatus.PENDING_WASH, GarmentStatus.PENDING_IRON, GarmentStatus.LOST]
};
export function canTransitionOrderStatus(current, next) {
    return ORDER_STATUS_TRANSITIONS[current]?.includes(next) ?? false;
}
export function canTransitionGarmentStatus(current, next) {
    return GARMENT_STATUS_TRANSITIONS[current]?.includes(next) ?? false;
}
export function getOrderStatusDisplayName(status) {
    const names = {
        [OrderStatus.PENDING_PAYMENT]: '待支付',
        [OrderStatus.PAID]: '已支付',
        [OrderStatus.PENDING_PICKUP]: '待取件',
        [OrderStatus.PICKUP_ASSIGNED]: '已分配骑手',
        [OrderStatus.PICKUP_IN_PROGRESS]: '取件中',
        [OrderStatus.PICKED_UP]: '已取件',
        [OrderStatus.ARRIVED_FACTORY]: '已到工厂',
        [OrderStatus.FACTORY_CHECKED]: '工厂点收完成',
        [OrderStatus.WASHING]: '洗涤中',
        [OrderStatus.IRONING]: '熨烫中',
        [OrderStatus.QUALITY_CHECK]: '质检中',
        [OrderStatus.READY_FOR_DELIVERY]: '待送件',
        [OrderStatus.DELIVERY_ASSIGNED]: '已分配送件骑手',
        [OrderStatus.DELIVERY_IN_PROGRESS]: '送件中',
        [OrderStatus.DELIVERED]: '已送达',
        [OrderStatus.COMPLETED]: '已完成',
        [OrderStatus.CANCELLED]: '已取消',
        [OrderStatus.EXCEPTION]: '异常'
    };
    return names[status] || status;
}
export function getGarmentStatusDisplayName(status) {
    const names = {
        [GarmentStatus.PENDING_CHECK]: '待点收',
        [GarmentStatus.CHECKED_IN]: '已点收',
        [GarmentStatus.PENDING_WASH]: '待洗涤',
        [GarmentStatus.WASHING]: '洗涤中',
        [GarmentStatus.WASHED]: '洗涤完成',
        [GarmentStatus.PENDING_IRON]: '待熨烫',
        [GarmentStatus.IRONING]: '熨烫中',
        [GarmentStatus.IRONED]: '熨烫完成',
        [GarmentStatus.QUALITY_CHECK]: '质检中',
        [GarmentStatus.QUALITY_PASSED]: '质检通过',
        [GarmentStatus.QUALITY_FAILED]: '质检未通过',
        [GarmentStatus.PACKED]: '已打包',
        [GarmentStatus.READY_FOR_DELIVERY]: '待送件',
        [GarmentStatus.OUT_FOR_DELIVERY]: '送件中',
        [GarmentStatus.DELIVERED]: '已送达',
        [GarmentStatus.LOST]: '已丢失',
        [GarmentStatus.DAMAGED]: '已损坏'
    };
    return names[status] || status;
}
//# sourceMappingURL=state-machine.js.map