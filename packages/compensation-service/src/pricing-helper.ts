import { ClothingCategory, ClothingMaterial, WashProcess } from '@laundry/common';
import { getBasePrice, SPECIAL_PROCESS_PRICES } from '@laundry/common';

export function calculateGarmentUnitPrice(
  category: ClothingCategory,
  material: ClothingMaterial,
  processes: WashProcess[]
): number {
  let total = 0;
  const standardProcesses: WashProcess[] = [];
  const specialProcesses: WashProcess[] = [];

  processes.forEach(p => {
    if ([WashProcess.WATER_WASH, WashProcess.DRY_CLEAN, WashProcess.IRON, WashProcess.CARE].includes(p)) {
      standardProcesses.push(p);
    } else {
      specialProcesses.push(p);
    }
  });

  standardProcesses.forEach(process => {
    total += getBasePrice(category, material, process);
  });

  if (standardProcesses.length === 0) {
    total += getBasePrice(category, material, WashProcess.WATER_WASH);
  }

  specialProcesses.forEach(process => {
    total += SPECIAL_PROCESS_PRICES[process] || 0;
  });

  return total;
}

export function calculateAdditionalCost(
  category: ClothingCategory,
  material: ClothingMaterial,
  originalProcesses: WashProcess[],
  newProcesses: WashProcess[]
): number {
  const originalPrice = calculateGarmentUnitPrice(category, material, originalProcesses);
  const newPrice = calculateGarmentUnitPrice(category, material, newProcesses);
  return Math.max(0, newPrice - originalPrice);
}

export function calculateLostCompensation(
  originalPrice: number,
  isPremiumBrand: boolean = false
): number {
  if (isPremiumBrand) {
    return Math.min(originalPrice * 3, 2000);
  }
  return Math.min(originalPrice * 2, 500);
}

export function calculateDamageCompensation(
  originalPrice: number,
  damageLevel: 'minor' | 'moderate' | 'severe'
): number {
  const rates = {
    minor: 0.2,
    moderate: 0.5,
    severe: 1.0
  };
  return Math.round(originalPrice * rates[damageLevel]);
}
