import express, { Request, Response, Router } from 'express';
import {
  FactoryCheckInRequest,
  UpdateGarmentStatusRequest,
  BatchUpdateGarmentStatusRequest,
  CreateBatchRequest,
  ApiResponse,
  GarmentStatus,
  ID
} from '@laundry/common';
import {
  factoryCheckIn,
  updateGarmentStatus,
  batchUpdateGarmentStatus,
  createBatch,
  startBatch,
  completeBatch,
  qualityCheck,
  getFactoryGarments,
  getFactoryBatches,
  getFactories,
  addGarmentPhoto
} from './service';

const router = Router();

function success<T>(res: Response, data?: T, message: string = 'success') {
  const response: ApiResponse<T> = {
    code: 0,
    message,
    data,
    timestamp: new Date()
  };
  res.json(response);
}

function error(res: Response, message: string, code: number = 400) {
  const response: ApiResponse = {
    code,
    message,
    timestamp: new Date()
  };
  res.status(code).json(response);
}

router.get('/factories', (_req: Request, res: Response) => {
  try {
    const result = getFactories();
    success(res, result);
  } catch (e: any) {
    error(res, e.message || '获取工厂列表失败');
  }
});

router.post('/factories/:id/checkin', (req: Request, res: Response) => {
  try {
    const operatorId = req.headers['x-user-id'] as ID;
    const body = req.body as FactoryCheckInRequest;
    const result = factoryCheckIn(req.params.id, operatorId, body);
    success(res, result, '点收成功');
  } catch (e: any) {
    error(res, e.message || '点收失败');
  }
});

router.get('/factories/:id/garments', (req: Request, res: Response) => {
  try {
    const status = req.query.status as GarmentStatus | undefined;
    const result = getFactoryGarments(req.params.id, status);
    success(res, result);
  } catch (e: any) {
    error(res, e.message || '获取工厂衣物列表失败');
  }
});

router.get('/factories/:id/batches', (req: Request, res: Response) => {
  try {
    const result = getFactoryBatches(req.params.id);
    success(res, result);
  } catch (e: any) {
    error(res, e.message || '获取批次列表失败');
  }
});

router.post('/factories/garments/status', (req: Request, res: Response) => {
  try {
    const operatorId = req.headers['x-user-id'] as ID;
    const body = req.body as UpdateGarmentStatusRequest;
    const result = updateGarmentStatus(body.garmentId, body, operatorId);
    if (!result) {
      return error(res, '更新衣物状态失败');
    }
    success(res, result, '状态更新成功');
  } catch (e: any) {
    error(res, e.message || '更新衣物状态失败');
  }
});

router.post('/factories/garments/batch-status', (req: Request, res: Response) => {
  try {
    const operatorId = req.headers['x-user-id'] as ID;
    const body = req.body as BatchUpdateGarmentStatusRequest;
    const result = batchUpdateGarmentStatus(body, operatorId);
    success(res, result, '批量状态更新成功');
  } catch (e: any) {
    error(res, e.message || '批量更新状态失败');
  }
});

router.post('/factories/batches', (req: Request, res: Response) => {
  try {
    const operatorId = req.headers['x-user-id'] as ID;
    const body = req.body as CreateBatchRequest;
    const result = createBatch(body, operatorId);
    success(res, result, '批次创建成功');
  } catch (e: any) {
    error(res, e.message || '创建批次失败');
  }
});

router.post('/factories/batches/:id/start', (req: Request, res: Response) => {
  try {
    const operatorId = req.headers['x-user-id'] as ID;
    const result = startBatch(req.params.id, operatorId);
    if (!result) {
      return error(res, '启动批次失败');
    }
    success(res, result, '批次已启动');
  } catch (e: any) {
    error(res, e.message || '启动批次失败');
  }
});

router.post('/factories/batches/:id/complete', (req: Request, res: Response) => {
  try {
    const operatorId = req.headers['x-user-id'] as ID;
    const result = completeBatch(req.params.id, operatorId);
    if (!result) {
      return error(res, '完成批次失败');
    }
    success(res, result, '批次已完成');
  } catch (e: any) {
    error(res, e.message || '完成批次失败');
  }
});

router.post('/factories/garments/:id/quality-check', (req: Request, res: Response) => {
  try {
    const operatorId = req.headers['x-user-id'] as ID;
    const { passed } = req.body;
    const result = qualityCheck(req.params.id, passed, operatorId);
    if (!result) {
      return error(res, '质检失败');
    }
    success(res, result, passed ? '质检通过' : '质检未通过');
  } catch (e: any) {
    error(res, e.message || '质检失败');
  }
});

router.post('/factories/garments/:id/photo', (req: Request, res: Response) => {
  try {
    const operatorId = req.headers['x-user-id'] as ID;
    const { type, url } = req.body;
    const result = addGarmentPhoto(req.params.id, type, url, operatorId);
    if (!result) {
      return error(res, '上传照片失败');
    }
    success(res, result, '照片上传成功');
  } catch (e: any) {
    error(res, e.message || '上传照片失败');
  }
});

export default router;
