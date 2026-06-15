import {
  Factory,
  Batch,
  GarmentItem,
  GarmentStatus,
  GarmentPhoto,
  FactoryCheckInRequest,
  UpdateGarmentStatusRequest,
  BatchUpdateGarmentStatusRequest,
  CreateBatchRequest,
  UserRole,
  WashProcess,
  ID
} from '@laundry/common';
import { canTransitionGarmentStatus } from '@laundry/common';
import {
  FactoryRepository,
  BatchRepository,
  FactoryGarmentRepository,
  generateBatchCode,
  initSampleFactories,
  createNewId
} from './repository';
import { v4 as uuidv4 } from 'uuid';

export function factoryCheckIn(
  factoryId: ID,
  operatorId: ID,
  request: FactoryCheckInRequest
): { garments: GarmentItem[]; batchCode?: string } {
  const now = new Date();
  const result: GarmentItem[] = [];

  request.garments.forEach(item => {
    let garment = FactoryGarmentRepository.findById(item.garmentId);
    if (!garment) {
      garment = {
        id: item.garmentId,
        orderId: request.orderId,
        category: 'other' as any,
        material: 'unknown' as any,
        processes: [],
        quantity: 1,
        unitPrice: 0,
        status: GarmentStatus.PENDING_CHECK,
        statusHistory: [],
        photos: [],
        exceptions: [],
        estimatedPrice: 0,
        finalPrice: 0,
        createdAt: now,
        updatedAt: now
      };
      FactoryGarmentRepository.save(garment);
    }

    FactoryGarmentRepository.setFactory(item.garmentId, factoryId);
    FactoryGarmentRepository.setTagNumber(item.garmentId, item.tagNumber);
    FactoryGarmentRepository.updateStatus(
      item.garmentId,
      GarmentStatus.CHECKED_IN,
      operatorId,
      UserRole.FACTORY_WORKER,
      factoryId,
      item.remark
    );
    FactoryGarmentRepository.updateStatus(
      item.garmentId,
      GarmentStatus.PENDING_WASH,
      operatorId,
      UserRole.FACTORY_WORKER
    );

    if (item.photos) {
      item.photos.forEach(url => {
        FactoryGarmentRepository.addPhoto(item.garmentId, {
          id: uuidv4(),
          url,
          type: 'factory_check',
          timestamp: now,
          uploaderId: operatorId
        });
      });
    }

    result.push(FactoryGarmentRepository.findById(item.garmentId)!);
  });

  FactoryRepository.updateLoad(factoryId, result.length);

  return { garments: result, batchCode: request.batchCode };
}

export function updateGarmentStatus(
  garmentId: ID,
  request: UpdateGarmentStatusRequest,
  operatorId?: ID
): GarmentItem | null {
  const garment = FactoryGarmentRepository.findById(garmentId);
  if (!garment) return null;

  if (!canTransitionGarmentStatus(garment.status, request.status)) {
    return null;
  }

  if (request.batchId) {
    FactoryGarmentRepository.setBatch(garmentId, request.batchId);
  }

  return FactoryGarmentRepository.updateStatus(
    garmentId,
    request.status,
    operatorId,
    UserRole.FACTORY_WORKER,
    garment.currentFactoryId,
    request.remark
  ) || null;
}

export function batchUpdateGarmentStatus(
  request: BatchUpdateGarmentStatusRequest,
  operatorId?: ID
): GarmentItem[] {
  const result: GarmentItem[] = [];

  for (const garmentId of request.garmentIds) {
    const garment = FactoryGarmentRepository.findById(garmentId);
    if (garment && canTransitionGarmentStatus(garment.status, request.status)) {
      const updated = FactoryGarmentRepository.updateStatus(
        garmentId,
        request.status,
        operatorId,
        UserRole.FACTORY_WORKER,
        garment.currentFactoryId,
        request.remark
      );
      if (updated && request.batchId) {
        FactoryGarmentRepository.setBatch(garmentId, request.batchId);
        BatchRepository.addGarments(request.batchId, [garmentId]);
      }
      if (updated) result.push(updated);
    }
  }

  return result;
}

export function createBatch(
  request: CreateBatchRequest,
  operatorId?: ID
): Batch {
  const factory = FactoryRepository.findById(request.factoryId);
  const factoryCode = factory?.code || 'FAC';

  const batch: Batch = {
    id: createNewId(),
    factoryId: request.factoryId,
    code: generateBatchCode(factoryCode, request.process),
    garmentIds: request.garmentIds,
    process: request.process,
    status: 'pending',
    createdAt: new Date(),
    updatedAt: new Date()
  };

  BatchRepository.save(batch);

  request.garmentIds.forEach(garmentId => {
    FactoryGarmentRepository.setBatch(garmentId, batch.id);
  });

  return batch;
}

export function startBatch(batchId: ID, operatorId?: ID): Batch | null {
  const batch = BatchRepository.findById(batchId);
  if (!batch) return null;

  BatchRepository.startBatch(batchId, operatorId);

  const garments = FactoryGarmentRepository.findByBatchId(batchId);
  garments.forEach(g => {
    if (batch.process === WashProcess.WATER_WASH || batch.process === WashProcess.DRY_CLEAN) {
      if (canTransitionGarmentStatus(g.status, GarmentStatus.WASHING)) {
        FactoryGarmentRepository.updateStatus(g.id, GarmentStatus.WASHING, operatorId, UserRole.FACTORY_WORKER);
      }
    } else if (batch.process === WashProcess.IRON) {
      if (canTransitionGarmentStatus(g.status, GarmentStatus.IRONING)) {
        FactoryGarmentRepository.updateStatus(g.id, GarmentStatus.IRONING, operatorId, UserRole.FACTORY_WORKER);
      }
    }
  });

  return BatchRepository.findById(batchId) || null;
}

export function completeBatch(batchId: ID, operatorId?: ID): Batch | null {
  const batch = BatchRepository.findById(batchId);
  if (!batch) return null;

  BatchRepository.completeBatch(batchId);

  const garments = FactoryGarmentRepository.findByBatchId(batchId);
  garments.forEach(g => {
    if (g.status === GarmentStatus.WASHING) {
      FactoryGarmentRepository.updateStatus(g.id, GarmentStatus.WASHED, operatorId, UserRole.FACTORY_WORKER);
      FactoryGarmentRepository.updateStatus(g.id, GarmentStatus.PENDING_IRON, operatorId, UserRole.FACTORY_WORKER);
    } else if (g.status === GarmentStatus.IRONING) {
      FactoryGarmentRepository.updateStatus(g.id, GarmentStatus.IRONED, operatorId, UserRole.FACTORY_WORKER);
      FactoryGarmentRepository.updateStatus(g.id, GarmentStatus.QUALITY_CHECK, operatorId, UserRole.FACTORY_WORKER);
    }
  });

  return BatchRepository.findById(batchId) || null;
}

export function qualityCheck(
  garmentId: ID,
  passed: boolean,
  operatorId?: ID
): GarmentItem | null {
  const garment = FactoryGarmentRepository.findById(garmentId);
  if (!garment) return null;

  if (garment.status !== GarmentStatus.QUALITY_CHECK) {
    return null;
  }

  if (passed) {
    FactoryGarmentRepository.updateStatus(garmentId, GarmentStatus.QUALITY_PASSED, operatorId, UserRole.FACTORY_WORKER);
    FactoryGarmentRepository.updateStatus(garmentId, GarmentStatus.PACKED, operatorId, UserRole.FACTORY_WORKER);
    FactoryGarmentRepository.updateStatus(garmentId, GarmentStatus.READY_FOR_DELIVERY, operatorId, UserRole.FACTORY_WORKER);
  } else {
    FactoryGarmentRepository.updateStatus(garmentId, GarmentStatus.QUALITY_FAILED, operatorId, UserRole.FACTORY_WORKER);
  }

  return FactoryGarmentRepository.findById(garmentId) || null;
}

export function getFactoryGarments(
  factoryId: ID,
  status?: GarmentStatus
): GarmentItem[] {
  let result = FactoryGarmentRepository.findByFactoryId(factoryId);
  if (status) {
    result = result.filter(g => g.status === status);
  }
  return result;
}

export function getFactoryBatches(factoryId: ID): Batch[] {
  return BatchRepository.findByFactoryId(factoryId);
}

export function getFactories(): Factory[] {
  initSampleFactories();
  return FactoryRepository.findAll();
}

export function addGarmentPhoto(
  garmentId: ID,
  photoType: GarmentPhoto['type'],
  url: string,
  uploaderId?: ID
): GarmentItem | null {
  const photo: GarmentPhoto = {
    id: uuidv4(),
    url,
    type: photoType,
    timestamp: new Date(),
    uploaderId
  };
  return FactoryGarmentRepository.addPhoto(garmentId, photo) || null;
}

export {
  FactoryRepository,
  BatchRepository,
  FactoryGarmentRepository
};
