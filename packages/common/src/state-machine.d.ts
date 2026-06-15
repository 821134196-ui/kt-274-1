import { OrderStatus, GarmentStatus } from './enums';
export declare const ORDER_STATUS_TRANSITIONS: Record<OrderStatus, OrderStatus[]>;
export declare const GARMENT_STATUS_TRANSITIONS: Record<GarmentStatus, GarmentStatus[]>;
export declare function canTransitionOrderStatus(current: OrderStatus, next: OrderStatus): boolean;
export declare function canTransitionGarmentStatus(current: GarmentStatus, next: GarmentStatus): boolean;
export declare function getOrderStatusDisplayName(status: OrderStatus): string;
export declare function getGarmentStatusDisplayName(status: GarmentStatus): string;
//# sourceMappingURL=state-machine.d.ts.map