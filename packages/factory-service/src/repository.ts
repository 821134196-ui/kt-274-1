import {
  Factory,
  Batch,
  GarmentItem,
  GarmentStatus,
  GarmentPhoto,
  UserRole,
  ID,
  OrderStatus
} from '@laundry/common';
import { v4 as uuidv4 } from 'uuid';

const factories = new Map<ID, Factory>();
const batches = new Map<ID, Batch>();
const garments = new Map<ID, GarmentItem>();

function createNewId(): ID {
  return uuidv4();
}

export function generateBatchCode(factoryCode: string, process: string): string {
  const now = new Date();
  const datePart = now.getFullYear().toString().slice(-2) +
    (now.getMonth() + 1).toString().padStart(2, '0') +
    now.getDate().toString().padStart(2, '0');
  const randomPart = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  return `${factoryCode}-${process.toUpperCase().slice(0, 3)}-${datePart}-${randomPart}`;
}

export const FactoryRepository = {
  save(factory: Factory): Factory {
    factories.set(factory.id, factory);
    return factory;
  },

  findById(id: ID): Factory | undefined {
    return factories.get(id);
  },

  findAll(): Factory[] {
    return Array.from(factories.values());
  },

  updateLoad(factoryId: ID, delta: number): Factory | undefined {
    const factory = factories.get(factoryId);
    if (!factory) return undefined;
    factory.currentLoad = Math.max(0, factory.currentLoad + delta);
    factory.updatedAt = new Date();
    return factory;
  }
};

export const BatchRepository = {
  save(batch: Batch): Batch {
    batches.set(batch.id, batch);
    return batch;
  },

  findById(id: ID): Batch | undefined {
    return batches.get(id);
  },

  findByFactoryId(factoryId: ID): Batch[] {
    return Array.from(batches.values())
      .filter(b => b.factoryId === factoryId)
      .sort((a, b) => (b.startedAt?.getTime() || 0) - (a.startedAt?.getTime() || 0));
  },

  findByCode(code: string): Batch | undefined {
    return Array.from(batches.values()).find(b => b.code === code);
  },

  startBatch(batchId: ID, operatorId?: ID): Batch | undefined {
    const batch = batches.get(batchId);
    if (!batch) return undefined;
    batch.status = 'processing';
    batch.startedAt = new Date();
    batch.operatorId = operatorId;
    batch.updatedAt = new Date();
    return batch;
  },

  completeBatch(batchId: ID): Batch | undefined {
    const batch = batches.get(batchId);
    if (!batch) return undefined;
    batch.status = 'completed';
    batch.completedAt = new Date();
    batch.updatedAt = new Date();
    return batch;
  },

  addGarments(batchId: ID, garmentIds: ID[]): Batch | undefined {
    const batch = batches.get(batchId);
    if (!batch) return undefined;
    batch.garmentIds = [...new Set([...batch.garmentIds, ...garmentIds])];
    batch.updatedAt = new Date();
    return batch;
  }
};

export const FactoryGarmentRepository = {
  save(garment: GarmentItem): GarmentItem {
    garments.set(garment.id, garment);
    return garment;
  },

  findById(id: ID): GarmentItem | undefined {
    return garments.get(id);
  },

  findByOrderId(orderId: ID): GarmentItem[] {
    return Array.from(garments.values()).filter(g => g.orderId === orderId);
  },

  findByFactoryId(factoryId: ID): GarmentItem[] {
    return Array.from(garments.values()).filter(g => g.currentFactoryId === factoryId);
  },

  findByStatus(status: GarmentStatus): GarmentItem[] {
    return Array.from(garments.values()).filter(g => g.status === status);
  },

  findByBatchId(batchId: ID): GarmentItem[] {
    return Array.from(garments.values()).filter(g => g.batchId === batchId);
  },

  setTagNumber(garmentId: ID, tagNumber: string): GarmentItem | undefined {
    const garment = garments.get(garmentId);
    if (!garment) return undefined;
    garment.tagNumber = tagNumber;
    garment.updatedAt = new Date();
    return garment;
  },

  setFactory(garmentId: ID, factoryId: ID): GarmentItem | undefined {
    const garment = garments.get(garmentId);
    if (!garment) return undefined;
    garment.currentFactoryId = factoryId;
    garment.currentStoreId = undefined;
    garment.updatedAt = new Date();
    return garment;
  },

  setStore(garmentId: ID, storeId: ID): GarmentItem | undefined {
    const garment = garments.get(garmentId);
    if (!garment) return undefined;
    garment.currentStoreId = storeId;
    garment.currentFactoryId = undefined;
    garment.updatedAt = new Date();
    return garment;
  },

  setBatch(garmentId: ID, batchId: ID): GarmentItem | undefined {
    const garment = garments.get(garmentId);
    if (!garment) return undefined;
    garment.batchId = batchId;
    garment.updatedAt = new Date();
    return garment;
  },

  addPhoto(garmentId: ID, photo: GarmentPhoto): GarmentItem | undefined {
    const garment = garments.get(garmentId);
    if (!garment) return undefined;
    garment.photos.push(photo);
    garment.updatedAt = new Date();
    return garment;
  },

  updateStatus(
    garmentId: ID,
    status: GarmentStatus,
    operatorId?: ID,
    operatorRole?: UserRole,
    location?: string,
    remark?: string
  ): GarmentItem | undefined {
    const garment = garments.get(garmentId);
    if (!garment) return undefined;
    garment.status = status;
    garment.statusHistory.push({
      status,
      timestamp: new Date(),
      operatorId,
      operatorRole,
      location,
      remark
    });
    garment.updatedAt = new Date();
    return garment;
  },

  batchUpdateStatus(
    garmentIds: ID[],
    status: GarmentStatus,
    batchId?: ID,
    operatorId?: ID,
    operatorRole?: UserRole,
    remark?: string
  ): GarmentItem[] {
    const result: GarmentItem[] = [];
    for (const id of garmentIds) {
      const garment = this.updateStatus(id, status, operatorId, operatorRole, undefined, remark);
      if (garment) {
        if (batchId) garment.batchId = batchId;
        result.push(garment);
      }
    }
    return result;
  },

  updateProcesses(garmentId: ID, processes: GarmentItem['processes']): GarmentItem | undefined {
    const garment = garments.get(garmentId);
    if (!garment) return undefined;
    garment.processes = processes;
    garment.updatedAt = new Date();
    return garment;
  },

  updateFinalPrice(garmentId: ID, price: number): GarmentItem | undefined {
    const garment = garments.get(garmentId);
    if (!garment) return undefined;
    garment.finalPrice = price;
    garment.updatedAt = new Date();
    return garment;
  }
};

export function initSampleFactories(): void {
  if (factories.size > 0) return;

  const samples: Factory[] = [
    {
      id: createNewId(),
      name: '中心洗涤工厂',
      code: 'FAC001',
      address: '工业园区1号路88号',
      province: '上海市',
      city: '上海市',
      district: '浦东新区',
      capacity: 1000,
      currentLoad: 0,
      workerIds: [],
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: createNewId(),
      name: '西区洗涤工厂',
      code: 'FAC002',
      address: '西区工业大道66号',
      province: '上海市',
      city: '上海市',
      district: '闵行区',
      capacity: 500,
      currentLoad: 0,
      workerIds: [],
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ];

  samples.forEach(f => factories.set(f.id, f));
}

export { createNewId };
