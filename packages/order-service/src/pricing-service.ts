import {
  GarmentItemRequest,
  EstimatePriceRequest,
  EstimatePriceResponse,
  OrderPricing,
  GarmentItem,
  Coupon,
  Membership,
  MembershipLevel,
  WashProcess,
  UrgencyLevel,
  ClothingCategory,
  ClothingMaterial,
  ID
} from '@laundry/common';
import {
  getBasePrice,
  URGENCY_MULTIPLIER,
  MEMBERSHIP_DISCOUNT_RATES,
  BASE_PICKUP_FEE,
  BASE_DELIVERY_FEE,
  FREE_DELIVERY_THRESHOLD,
  SPECIAL_PROCESS_PRICES
} from '@laundry/common';
import { createNewId } from './repository';

export interface PriceBreakdown {
  category: ClothingCategory;
  material: ClothingMaterial;
  processes: WashProcess[];
  quantity: number;
  unitPrice: number;
  subtotal: number;
}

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

export function calculateItemBreakdown(
  garments: GarmentItemRequest[]
): { breakdown: PriceBreakdown[]; subTotal: number } {
  const breakdown: PriceBreakdown[] = [];
  let subTotal = 0;

  garments.forEach(g => {
    const unitPrice = calculateGarmentUnitPrice(g.category, g.material, g.processes);
    const subtotal = unitPrice * g.quantity;
    breakdown.push({
      category: g.category,
      material: g.material,
      processes: g.processes,
      quantity: g.quantity,
      unitPrice,
      subtotal
    });
    subTotal += subtotal;
  });

  return { breakdown, subTotal };
}

export function calculateUrgencyFee(subTotal: number, urgency: UrgencyLevel): number {
  const multiplier = URGENCY_MULTIPLIER[urgency];
  if (multiplier > 1) {
    return Math.round(subTotal * (multiplier - 1));
  }
  return 0;
}

export function calculateMemberDiscount(
  subTotal: number,
  membershipLevel?: MembershipLevel
): number {
  if (!membershipLevel) return 0;
  const discountRate = MEMBERSHIP_DISCOUNT_RATES[membershipLevel];
  return Math.round(subTotal * (1 - discountRate));
}

export function calculateCouponDiscount(
  subTotal: number,
  coupon?: Coupon
): number {
  if (!coupon) return 0;

  if (coupon.minOrderAmount && subTotal < coupon.minOrderAmount) {
    return 0;
  }

  if (coupon.type === 'discount' && coupon.discountRate) {
    return Math.round(subTotal * (1 - coupon.discountRate));
  }

  if (coupon.type === 'fixed_amount' && coupon.fixedAmount) {
    return Math.min(coupon.fixedAmount, subTotal);
  }

  return 0;
}

export function calculateDeliveryFee(subTotal: number): number {
  if (subTotal >= FREE_DELIVERY_THRESHOLD) return 0;
  return BASE_DELIVERY_FEE;
}

export function estimatePrice(request: EstimatePriceRequest): EstimatePriceResponse {
  const { garments, urgency, couponId, userId, hasPickup, hasDelivery } = request;

  const { breakdown, subTotal } = calculateItemBreakdown(garments);

  const urgencyFee = calculateUrgencyFee(subTotal, urgency);
  const memberDiscount = 0;
  const couponDiscount = 0;
  const pickupFee = hasPickup ? BASE_PICKUP_FEE : 0;
  const deliveryFee = hasDelivery ? calculateDeliveryFee(subTotal) : 0;

  const discountedTotal = subTotal - memberDiscount - couponDiscount;
  const totalAmount = Math.max(0, discountedTotal + urgencyFee + pickupFee + deliveryFee);

  return {
    subTotal,
    memberDiscount,
    couponDiscount,
    urgentFee: urgencyFee,
    deliveryFee,
    pickupFee,
    totalAmount,
    itemBreakdown: breakdown
  };
}

export function createGarmentItem(
  orderId: ID,
  request: GarmentItemRequest
): GarmentItem {
  const now = new Date();
  const unitPrice = calculateGarmentUnitPrice(request.category, request.material, request.processes);
  const estimatedPrice = unitPrice * request.quantity;

  return {
    id: createNewId(),
    orderId,
    category: request.category,
    material: request.material,
    processes: request.processes,
    quantity: request.quantity,
    unitPrice,
    status: 'pending_check' as any,
    statusHistory: [{
      status: 'pending_check' as any,
      timestamp: now
    }],
    photos: [],
    exceptions: [],
    estimatedPrice,
    finalPrice: estimatedPrice,
    brand: request.brand,
    color: request.color,
    description: request.description,
    createdAt: now,
    updatedAt: now
  };
}

export function createOrderPricing(
  garments: GarmentItem[],
  urgency: UrgencyLevel,
  membership?: Membership,
  coupon?: Coupon,
  hasPickup: boolean = true,
  hasDelivery: boolean = true
): OrderPricing {
  const subTotal = garments.reduce((sum, g) => sum + g.estimatedPrice, 0);
  const urgencyFee = calculateUrgencyFee(subTotal, urgency);
  const memberDiscount = calculateMemberDiscount(subTotal, membership?.level);
  const couponDiscount = calculateCouponDiscount(subTotal, coupon);
  const pickupFee = hasPickup ? BASE_PICKUP_FEE : 0;
  const deliveryFee = hasDelivery ? calculateDeliveryFee(subTotal) : 0;

  const discountedTotal = subTotal - memberDiscount - couponDiscount;
  const totalAmount = Math.max(0, discountedTotal + urgencyFee + pickupFee + deliveryFee);

  return {
    subTotal,
    memberDiscount,
    couponDiscount,
    urgentFee: urgencyFee,
    deliveryFee,
    pickupFee,
    totalAmount,
    paidAmount: 0,
    pendingAmount: totalAmount,
    priceAdjustments: []
  };
}

export function recalculateOrderPricing(
  pricing: OrderPricing,
  adjustments: { garmentId: ID; additionalAmount: number }[]
): OrderPricing {
  const totalAdjustment = adjustments.reduce((sum, a) => sum + a.additionalAmount, 0);
  const newSubTotal = pricing.subTotal + totalAdjustment;
  const newTotal = newSubTotal + pricing.urgentFee + pricing.deliveryFee + pricing.pickupFee - pricing.memberDiscount - pricing.couponDiscount;

  return {
    ...pricing,
    subTotal: newSubTotal,
    totalAmount: Math.max(0, newTotal),
    pendingAmount: Math.max(0, newTotal - pricing.paidAmount)
  };
}
