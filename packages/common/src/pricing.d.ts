import { ClothingCategory, ClothingMaterial, WashProcess, UrgencyLevel, MembershipLevel } from './enums';
export interface PriceConfig {
    category: ClothingCategory;
    material: ClothingMaterial;
    process: WashProcess;
    basePrice: number;
    durationHours: number;
}
export declare const PRICE_CONFIGS: PriceConfig[];
export declare const SPECIAL_PROCESS_PRICES: Record<WashProcess, number>;
export declare const URGENCY_MULTIPLIER: Record<UrgencyLevel, number>;
export declare const MEMBERSHIP_DISCOUNT_RATES: Record<MembershipLevel, number>;
export declare const BASE_PICKUP_FEE = 5;
export declare const BASE_DELIVERY_FEE = 5;
export declare const FREE_DELIVERY_THRESHOLD = 50;
export declare function getBasePrice(category: ClothingCategory, material: ClothingMaterial, process: WashProcess): number;
export declare function getProcessDuration(category: ClothingCategory, material: ClothingMaterial, process: WashProcess): number;
//# sourceMappingURL=pricing.d.ts.map