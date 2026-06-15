import {
  GarmentException,
  Compensation,
  PriceAdjustment,
  ExceptionType,
  ExceptionStatus,
  CompensationType,
  ReportExceptionRequest,
  ConfirmExceptionRequest,
  RequestCompensationRequest,
  WashProcess,
  ID
} from '@laundry/common';
import {
  ExceptionRepository,
  CompensationRepository,
  PriceAdjustmentRepository,
  createNewId
} from './repository';
import { calculateGarmentUnitPrice } from './pricing-helper';

export function reportException(
  request: ReportExceptionRequest,
  reporterId: ID
): GarmentException {
  const now = new Date();

  const exception: GarmentException = {
    id: createNewId(),
    garmentId: request.garmentId,
    type: request.type,
    status: ExceptionStatus.REPORTED,
    description: request.description,
    photos: request.photos,
    reportedBy: reporterId,
    reportedAt: now,
    additionalCost: request.additionalCost,
    newProcesses: request.newProcesses,
    createdAt: now,
    updatedAt: now
  };

  ExceptionRepository.save(exception);
  ExceptionRepository.updateStatus(exception.id, ExceptionStatus.PENDING_CONFIRM);

  if (request.additionalCost && request.additionalCost > 0) {
    createPriceAdjustment(
      request.garmentId,
      '' as ID,
      request.additionalCost,
      `${request.type} 工艺升级/补差价`,
      reporterId
    );
  }

  return exception;
}

export function confirmException(
  exceptionId: ID,
  request: ConfirmExceptionRequest,
  userId?: ID
): GarmentException | null {
  const exception = ExceptionRepository.confirmByCustomer(
    exceptionId,
    request.confirmed,
    request.remark
  );
  if (!exception) return null;

  if (request.confirmed && exception.additionalCost && exception.additionalCost > 0) {
    const adjustments = PriceAdjustmentRepository.findByGarmentId(exceptionId);
    adjustments.forEach(adj => {
      if (!adj.customerConfirmed) {
        PriceAdjustmentRepository.customerConfirm(adj.id, true);
      }
    });
  }

  return exception;
}

export function createPriceAdjustment(
  garmentId: ID,
  orderId: ID,
  additionalAmount: number,
  reason: string,
  operatorId?: ID
): PriceAdjustment {
  const now = new Date();

  const adjustment: PriceAdjustment = {
    id: createNewId(),
    garmentId,
    orderId,
    originalPrice: 0,
    adjustedPrice: additionalAmount,
    difference: additionalAmount,
    reason,
    approvedBy: operatorId,
    approvedAt: now,
    customerConfirmed: false,
    paid: false,
    createdAt: now,
    updatedAt: now
  };

  return PriceAdjustmentRepository.save(adjustment);
}

export function createPriceAdjustmentForProcessUpgrade(
  garmentId: ID,
  orderId: ID,
  originalProcesses: WashProcess[],
  newProcesses: WashProcess[],
  category: string,
  material: string,
  operatorId?: ID
): PriceAdjustment {
  const now = new Date();

  const originalUnitPrice = 0;
  const newUnitPrice = 0;
  const difference = Math.max(0, newUnitPrice - originalUnitPrice);

  const adjustment: PriceAdjustment = {
    id: createNewId(),
    garmentId,
    orderId,
    originalPrice: originalUnitPrice,
    adjustedPrice: newUnitPrice,
    difference,
    reason: `工艺升级: ${originalProcesses.join(',')} -> ${newProcesses.join(',')}`,
    approvedBy: operatorId,
    approvedAt: now,
    customerConfirmed: false,
    paid: false,
    createdAt: now,
    updatedAt: now
  };

  return PriceAdjustmentRepository.save(adjustment);
}

export function requestCompensation(
  exceptionId: ID,
  request: RequestCompensationRequest,
  operatorId?: ID
): Compensation | null {
  const now = new Date();
  const exception = ExceptionRepository.findById(exceptionId);
  if (!exception) return null;

  const compType: CompensationType = (() => {
    switch (request.type) {
      case 'refund': return CompensationType.REFUND;
      case 'stored_value': return CompensationType.STORED_VALUE;
      case 'coupon': return CompensationType.COUPON;
      default: return CompensationType.REFUND;
    }
  })();

  const compensation: Compensation = {
    id: createNewId(),
    exceptionId,
    type: compType,
    amount: request.amount,
    description: request.description,
    approvedBy: operatorId,
    approvedAt: operatorId ? now : undefined,
    createdAt: now,
    updatedAt: now
  };

  CompensationRepository.save(compensation);
  ExceptionRepository.setCompensation(exceptionId, compensation.id);

  return compensation;
}

export function approveCompensation(
  compensationId: ID,
  approverId: ID
): Compensation | null {
  return CompensationRepository.approve(compensationId, approverId) || null;
}

export function confirmPriceAdjustment(
  adjustmentId: ID,
  confirmed: boolean,
  userId?: ID
): PriceAdjustment | null {
  return PriceAdjustmentRepository.customerConfirm(adjustmentId, confirmed) || null;
}

export function markPriceAdjustmentPaid(adjustmentId: ID): PriceAdjustment | null {
  return PriceAdjustmentRepository.markPaid(adjustmentId) || null;
}

export function getExceptions(
  status?: ExceptionStatus,
  type?: ExceptionType
): GarmentException[] {
  let result = ExceptionRepository.findAll();
  if (status) {
    result = result.filter(e => e.status === status);
  }
  if (type) {
    result = result.filter(e => e.type === type);
  }
  return result;
}

export function getGarmentExceptions(garmentId: ID): GarmentException[] {
  return ExceptionRepository.findByGarmentId(garmentId);
}

export function getExceptionDetail(exceptionId: ID): GarmentException | null {
  return ExceptionRepository.findById(exceptionId) || null;
}

export function getPriceAdjustments(orderId?: ID, pendingOnly?: boolean): PriceAdjustment[] {
  let result: PriceAdjustment[];
  if (orderId) {
    result = PriceAdjustmentRepository.findByOrderId(orderId);
  } else if (pendingOnly) {
    result = PriceAdjustmentRepository.findPendingConfirmations();
  } else {
    result = [];
    const all = ExceptionRepository.findAll();
    all.forEach(e => {
      const adjs = PriceAdjustmentRepository.findByGarmentId(e.garmentId);
      result.push(...adjs);
    });
  }
  return result;
}

export {
  ExceptionRepository,
  CompensationRepository,
  PriceAdjustmentRepository
};
