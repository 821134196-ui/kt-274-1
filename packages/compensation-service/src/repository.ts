import {
  GarmentException,
  Compensation,
  PriceAdjustment,
  ExceptionType,
  ExceptionStatus,
  CompensationType,
  ID
} from '@laundry/common';
import { v4 as uuidv4 } from 'uuid';

const exceptions = new Map<ID, GarmentException>();
const compensations = new Map<ID, Compensation>();
const priceAdjustments = new Map<ID, PriceAdjustment>();

function createNewId(): ID {
  return uuidv4();
}

export const ExceptionRepository = {
  save(exception: GarmentException): GarmentException {
    exceptions.set(exception.id, exception);
    return exception;
  },

  findById(id: ID): GarmentException | undefined {
    return exceptions.get(id);
  },

  findByGarmentId(garmentId: ID): GarmentException[] {
    return Array.from(exceptions.values()).filter(e => e.garmentId === garmentId);
  },

  findByOrderId(orderId: ID): GarmentException[] {
    return Array.from(exceptions.values()).filter(e => {
      const garment = Array.from(exceptions.values()).find(x => x.id === e.id);
      return true;
    });
  },

  findByStatus(status: ExceptionStatus): GarmentException[] {
    return Array.from(exceptions.values()).filter(e => e.status === status);
  },

  findByType(type: ExceptionType): GarmentException[] {
    return Array.from(exceptions.values()).filter(e => e.type === type);
  },

  findAll(): GarmentException[] {
    return Array.from(exceptions.values()).sort((a, b) => b.reportedAt.getTime() - a.reportedAt.getTime());
  },

  updateStatus(exceptionId: ID, status: ExceptionStatus): GarmentException | undefined {
    const exception = exceptions.get(exceptionId);
    if (!exception) return undefined;
    exception.status = status;
    exception.updatedAt = new Date();
    return exception;
  },

  confirmByCustomer(exceptionId: ID, confirmed: boolean, remark?: string): GarmentException | undefined {
    const exception = exceptions.get(exceptionId);
    if (!exception) return undefined;
    exception.customerConfirmed = confirmed;
    exception.customerConfirmedAt = new Date();
    exception.status = confirmed ? ExceptionStatus.CONFIRMED : ExceptionStatus.REJECTED;
    exception.updatedAt = new Date();
    return exception;
  },

  setCompensation(exceptionId: ID, compensationId: ID): GarmentException | undefined {
    const exception = exceptions.get(exceptionId);
    if (!exception) return undefined;
    const comp = compensations.get(compensationId);
    if (comp) {
      exception.compensation = comp;
    }
    exception.status = ExceptionStatus.RESOLVED;
    exception.updatedAt = new Date();
    return exception;
  }
};

export const CompensationRepository = {
  save(compensation: Compensation): Compensation {
    compensations.set(compensation.id, compensation);
    return compensation;
  },

  findById(id: ID): Compensation | undefined {
    return compensations.get(id);
  },

  findByExceptionId(exceptionId: ID): Compensation | undefined {
    return compensations.get(exceptionId);
  },

  findAll(): Compensation[] {
    return Array.from(compensations.values()).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  },

  approve(compensationId: ID, approvedBy: ID): Compensation | undefined {
    const comp = compensations.get(compensationId);
    if (!comp) return undefined;
    comp.approvedBy = approvedBy;
    comp.approvedAt = new Date();
    comp.updatedAt = new Date();
    return comp;
  },

  markPaid(compensationId: ID): Compensation | undefined {
    const comp = compensations.get(compensationId);
    if (!comp) return undefined;
    comp.paidAt = new Date();
    comp.updatedAt = new Date();
    return comp;
  }
};

export const PriceAdjustmentRepository = {
  save(adjustment: PriceAdjustment): PriceAdjustment {
    priceAdjustments.set(adjustment.id, adjustment);
    return adjustment;
  },

  findById(id: ID): PriceAdjustment | undefined {
    return priceAdjustments.get(id);
  },

  findByGarmentId(garmentId: ID): PriceAdjustment[] {
    return Array.from(priceAdjustments.values()).filter(a => a.garmentId === garmentId);
  },

  findByOrderId(orderId: ID): PriceAdjustment[] {
    return Array.from(priceAdjustments.values()).filter(a => a.orderId === orderId);
  },

  findPendingConfirmations(): PriceAdjustment[] {
    return Array.from(priceAdjustments.values()).filter(a => !a.customerConfirmed);
  },

  customerConfirm(adjustmentId: ID, confirmed: boolean): PriceAdjustment | undefined {
    const adjustment = priceAdjustments.get(adjustmentId);
    if (!adjustment) return undefined;
    adjustment.customerConfirmed = confirmed;
    adjustment.customerConfirmedAt = new Date();
    adjustment.updatedAt = new Date();
    return adjustment;
  },

  markPaid(adjustmentId: ID): PriceAdjustment | undefined {
    const adjustment = priceAdjustments.get(adjustmentId);
    if (!adjustment) return undefined;
    adjustment.paid = true;
    adjustment.paidAt = new Date();
    adjustment.updatedAt = new Date();
    return adjustment;
  },

  approve(adjustmentId: ID, approvedBy: ID): PriceAdjustment | undefined {
    const adjustment = priceAdjustments.get(adjustmentId);
    if (!adjustment) return undefined;
    adjustment.approvedBy = approvedBy;
    adjustment.approvedAt = new Date();
    adjustment.updatedAt = new Date();
    return adjustment;
  }
};

export { createNewId };
