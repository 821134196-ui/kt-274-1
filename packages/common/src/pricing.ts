import { ClothingCategory, ClothingMaterial, WashProcess, UrgencyLevel, MembershipLevel } from './enums';

export interface PriceConfig {
  category: ClothingCategory;
  material: ClothingMaterial;
  process: WashProcess;
  basePrice: number;
  durationHours: number;
}

export const PRICE_CONFIGS: PriceConfig[] = [
  { category: ClothingCategory.SHIRT, material: ClothingMaterial.COTTON, process: WashProcess.WATER_WASH, basePrice: 8, durationHours: 24 },
  { category: ClothingCategory.SHIRT, material: ClothingMaterial.COTTON, process: WashProcess.IRON, basePrice: 5, durationHours: 12 },
  { category: ClothingCategory.SHIRT, material: ClothingMaterial.COTTON, process: WashProcess.DRY_CLEAN, basePrice: 20, durationHours: 48 },
  { category: ClothingCategory.SHIRT, material: ClothingMaterial.COTTON, process: WashProcess.CARE, basePrice: 15, durationHours: 36 },
  { category: ClothingCategory.T_SHIRT, material: ClothingMaterial.COTTON, process: WashProcess.WATER_WASH, basePrice: 6, durationHours: 24 },
  { category: ClothingCategory.T_SHIRT, material: ClothingMaterial.COTTON, process: WashProcess.IRON, basePrice: 4, durationHours: 12 },
  { category: ClothingCategory.T_SHIRT, material: ClothingMaterial.COTTON, process: WashProcess.DRY_CLEAN, basePrice: 18, durationHours: 48 },
  { category: ClothingCategory.SUIT, material: ClothingMaterial.WOOL, process: WashProcess.DRY_CLEAN, basePrice: 60, durationHours: 72 },
  { category: ClothingCategory.SUIT, material: ClothingMaterial.WOOL, process: WashProcess.IRON, basePrice: 20, durationHours: 24 },
  { category: ClothingCategory.SUIT, material: ClothingMaterial.WOOL, process: WashProcess.CARE, basePrice: 80, durationHours: 96 },
  { category: ClothingCategory.COAT, material: ClothingMaterial.WOOL, process: WashProcess.DRY_CLEAN, basePrice: 80, durationHours: 72 },
  { category: ClothingCategory.COAT, material: ClothingMaterial.WOOL, process: WashProcess.IRON, basePrice: 25, durationHours: 24 },
  { category: ClothingCategory.COAT, material: ClothingMaterial.WOOL, process: WashProcess.CARE, basePrice: 120, durationHours: 96 },
  { category: ClothingCategory.JACKET, material: ClothingMaterial.POLYESTER, process: WashProcess.WATER_WASH, basePrice: 15, durationHours: 24 },
  { category: ClothingCategory.JACKET, material: ClothingMaterial.POLYESTER, process: WashProcess.DRY_CLEAN, basePrice: 35, durationHours: 48 },
  { category: ClothingCategory.JACKET, material: ClothingMaterial.POLYESTER, process: WashProcess.IRON, basePrice: 10, durationHours: 12 },
  { category: ClothingCategory.TROUSERS, material: ClothingMaterial.COTTON, process: WashProcess.WATER_WASH, basePrice: 10, durationHours: 24 },
  { category: ClothingCategory.TROUSERS, material: ClothingMaterial.COTTON, process: WashProcess.DRY_CLEAN, basePrice: 25, durationHours: 48 },
  { category: ClothingCategory.TROUSERS, material: ClothingMaterial.COTTON, process: WashProcess.IRON, basePrice: 8, durationHours: 12 },
  { category: ClothingCategory.TROUSERS, material: ClothingMaterial.WOOL, process: WashProcess.DRY_CLEAN, basePrice: 40, durationHours: 48 },
  { category: ClothingCategory.SKIRT, material: ClothingMaterial.COTTON, process: WashProcess.WATER_WASH, basePrice: 10, durationHours: 24 },
  { category: ClothingCategory.SKIRT, material: ClothingMaterial.SILK, process: WashProcess.DRY_CLEAN, basePrice: 35, durationHours: 48 },
  { category: ClothingCategory.SKIRT, material: ClothingMaterial.SILK, process: WashProcess.CARE, basePrice: 50, durationHours: 72 },
  { category: ClothingCategory.DRESS, material: ClothingMaterial.COTTON, process: WashProcess.WATER_WASH, basePrice: 18, durationHours: 24 },
  { category: ClothingCategory.DRESS, material: ClothingMaterial.SILK, process: WashProcess.DRY_CLEAN, basePrice: 50, durationHours: 48 },
  { category: ClothingCategory.DRESS, material: ClothingMaterial.SILK, process: WashProcess.CARE, basePrice: 80, durationHours: 72 },
  { category: ClothingCategory.SWEATER, material: ClothingMaterial.WOOL, process: WashProcess.WATER_WASH, basePrice: 20, durationHours: 36 },
  { category: ClothingCategory.SWEATER, material: ClothingMaterial.WOOL, process: WashProcess.DRY_CLEAN, basePrice: 35, durationHours: 48 },
  { category: ClothingCategory.SWEATER, material: ClothingMaterial.CASHMERE, process: WashProcess.DRY_CLEAN, basePrice: 80, durationHours: 72 },
  { category: ClothingCategory.SWEATER, material: ClothingMaterial.CASHMERE, process: WashProcess.CARE, basePrice: 150, durationHours: 96 },
  { category: ClothingCategory.UNDERWEAR, material: ClothingMaterial.COTTON, process: WashProcess.WATER_WASH, basePrice: 5, durationHours: 12 },
  { category: ClothingCategory.SOCKS, material: ClothingMaterial.COTTON, process: WashProcess.WATER_WASH, basePrice: 3, durationHours: 12 },
  { category: ClothingCategory.BED_SHEET, material: ClothingMaterial.COTTON, process: WashProcess.WATER_WASH, basePrice: 25, durationHours: 24 },
  { category: ClothingCategory.BED_SHEET, material: ClothingMaterial.COTTON, process: WashProcess.IRON, basePrice: 15, durationHours: 12 },
  { category: ClothingCategory.QUILT_COVER, material: ClothingMaterial.COTTON, process: WashProcess.WATER_WASH, basePrice: 35, durationHours: 36 },
  { category: ClothingCategory.QUILT_COVER, material: ClothingMaterial.COTTON, process: WashProcess.IRON, basePrice: 20, durationHours: 12 },
  { category: ClothingCategory.PILLOWCASE, material: ClothingMaterial.COTTON, process: WashProcess.WATER_WASH, basePrice: 8, durationHours: 12 },
  { category: ClothingCategory.CURTAIN, material: ClothingMaterial.COTTON, process: WashProcess.WATER_WASH, basePrice: 50, durationHours: 48 },
  { category: ClothingCategory.CURTAIN, material: ClothingMaterial.POLYESTER, process: WashProcess.DRY_CLEAN, basePrice: 80, durationHours: 72 },
  { category: ClothingCategory.DOWN_JACKET, material: ClothingMaterial.DOWN, process: WashProcess.DOWN_CARE, basePrice: 120, durationHours: 96 },
  { category: ClothingCategory.DOWN_JACKET, material: ClothingMaterial.DOWN, process: WashProcess.WATER_WASH, basePrice: 80, durationHours: 72 },
  { category: ClothingCategory.LEATHER, material: ClothingMaterial.LEATHER, process: WashProcess.LEATHER_CARE, basePrice: 200, durationHours: 120 },
  { category: ClothingCategory.LEATHER, material: ClothingMaterial.LEATHER, process: WashProcess.DRY_CLEAN, basePrice: 150, durationHours: 96 },
  { category: ClothingCategory.WOOL, material: ClothingMaterial.WOOL, process: WashProcess.DRY_CLEAN, basePrice: 50, durationHours: 72 },
  { category: ClothingCategory.SILK, material: ClothingMaterial.SILK, process: WashProcess.DRY_CLEAN, basePrice: 60, durationHours: 72 },
  { category: ClothingCategory.SILK, material: ClothingMaterial.SILK, process: WashProcess.CARE, basePrice: 100, durationHours: 96 },
  { category: ClothingCategory.OTHER, material: ClothingMaterial.UNKNOWN, process: WashProcess.WATER_WASH, basePrice: 10, durationHours: 24 },
  { category: ClothingCategory.OTHER, material: ClothingMaterial.UNKNOWN, process: WashProcess.DRY_CLEAN, basePrice: 30, durationHours: 48 },
  { category: ClothingCategory.OTHER, material: ClothingMaterial.UNKNOWN, process: WashProcess.IRON, basePrice: 8, durationHours: 12 }
];

export const SPECIAL_PROCESS_PRICES: Record<WashProcess, number> = {
  [WashProcess.STAIN_REMOVAL]: 30,
  [WashProcess.BLEACH]: 20,
  [WashProcess.COLOR_FIX]: 25,
  [WashProcess.LEATHER_CARE]: 100,
  [WashProcess.DOWN_CARE]: 50,
  [WashProcess.WATER_WASH]: 0,
  [WashProcess.DRY_CLEAN]: 0,
  [WashProcess.IRON]: 0,
  [WashProcess.CARE]: 0
};

export const URGENCY_MULTIPLIER: Record<UrgencyLevel, number> = {
  [UrgencyLevel.NORMAL]: 1,
  [UrgencyLevel.URGENT]: 1.5,
  [UrgencyLevel.SUPER_URGENT]: 2
};

export const MEMBERSHIP_DISCOUNT_RATES: Record<MembershipLevel, number> = {
  [MembershipLevel.NORMAL]: 1,
  [MembershipLevel.BRONZE]: 0.95,
  [MembershipLevel.SILVER]: 0.9,
  [MembershipLevel.GOLD]: 0.85,
  [MembershipLevel.PLATINUM]: 0.8
};

export const BASE_PICKUP_FEE = 5;
export const BASE_DELIVERY_FEE = 5;
export const FREE_DELIVERY_THRESHOLD = 50;

export function getBasePrice(
  category: ClothingCategory,
  material: ClothingMaterial,
  process: WashProcess
): number {
  const config = PRICE_CONFIGS.find(
    p => p.category === category && p.material === material && p.process === process
  );
  if (config) return config.basePrice;

  const fallbackConfig = PRICE_CONFIGS.find(
    p => p.category === category && p.process === process
  );
  if (fallbackConfig) return fallbackConfig.basePrice;

  const genericConfig = PRICE_CONFIGS.find(
    p => p.category === ClothingCategory.OTHER && p.process === process
  );
  return genericConfig?.basePrice ?? 15;
}

export function getProcessDuration(
  category: ClothingCategory,
  material: ClothingMaterial,
  process: WashProcess
): number {
  const config = PRICE_CONFIGS.find(
    p => p.category === category && p.material === material && p.process === process
  );
  return config?.durationHours ?? 24;
}
