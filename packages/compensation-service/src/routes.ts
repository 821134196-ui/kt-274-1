import express, { Request, Response, Router } from 'express';
import {
  ReportExceptionRequest,
  ConfirmExceptionRequest,
  RequestCompensationRequest,
  ApiResponse,
  ExceptionStatus,
  ExceptionType,
  ID
} from '@laundry/common';
import {
  reportException,
  confirmException,
  requestCompensation,
  approveCompensation,
  confirmPriceAdjustment,
  markPriceAdjustmentPaid,
  getExceptions,
  getGarmentExceptions,
  getExceptionDetail,
  getPriceAdjustments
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

router.post('/exceptions/report', (req: Request, res: Response) => {
  try {
    const reporterId = req.headers['x-user-id'] as ID;
    const body = req.body as ReportExceptionRequest;
    const result = reportException(body, reporterId);
    success(res, result, '异常上报成功');
  } catch (e: any) {
    error(res, e.message || '异常上报失败');
  }
});

router.get('/exceptions', (req: Request, res: Response) => {
  try {
    const status = req.query.status as ExceptionStatus | undefined;
    const type = req.query.type as ExceptionType | undefined;
    const result = getExceptions(status, type);
    success(res, result);
  } catch (e: any) {
    error(res, e.message || '获取异常列表失败');
  }
});

router.get('/exceptions/:id', (req: Request, res: Response) => {
  try {
    const result = getExceptionDetail(req.params.id);
    if (!result) {
      return error(res, '异常记录不存在', 404);
    }
    success(res, result);
  } catch (e: any) {
    error(res, e.message || '获取异常详情失败');
  }
});

router.get('/exceptions/garment/:garmentId', (req: Request, res: Response) => {
  try {
    const result = getGarmentExceptions(req.params.garmentId);
    success(res, result);
  } catch (e: any) {
    error(res, e.message || '获取衣物异常列表失败');
  }
});

router.post('/exceptions/:id/confirm', (req: Request, res: Response) => {
  try {
    const userId = req.headers['x-user-id'] as ID;
    const body = req.body as ConfirmExceptionRequest;
    const result = confirmException(req.params.id, body, userId);
    if (!result) {
      return error(res, '确认失败');
    }
    success(res, result, body.confirmed ? '已确认' : '已拒绝');
  } catch (e: any) {
    error(res, e.message || '确认失败');
  }
});

router.post('/exceptions/:id/compensation', (req: Request, res: Response) => {
  try {
    const operatorId = req.headers['x-user-id'] as ID;
    const body = req.body as RequestCompensationRequest;
    const result = requestCompensation(req.params.id, body, operatorId);
    if (!result) {
      return error(res, '申请赔付失败');
    }
    success(res, result, '赔付申请已提交');
  } catch (e: any) {
    error(res, e.message || '申请赔付失败');
  }
});

router.post('/compensations/:id/approve', (req: Request, res: Response) => {
  try {
    const approverId = req.headers['x-user-id'] as ID;
    if (!approverId) {
      return error(res, '未授权', 401);
    }
    const result = approveCompensation(req.params.id, approverId);
    if (!result) {
      return error(res, '审批失败');
    }
    success(res, result, '已审批');
  } catch (e: any) {
    error(res, e.message || '审批失败');
  }
});

router.get('/price-adjustments', (req: Request, res: Response) => {
  try {
    const orderId = req.query.orderId as ID | undefined;
    const pendingOnly = req.query.pendingOnly === 'true';
    const result = getPriceAdjustments(orderId, pendingOnly);
    success(res, result);
  } catch (e: any) {
    error(res, e.message || '获取价格调整列表失败');
  }
});

router.post('/price-adjustments/:id/confirm', (req: Request, res: Response) => {
  try {
    const userId = req.headers['x-user-id'] as ID;
    const { confirmed } = req.body;
    const result = confirmPriceAdjustment(req.params.id, confirmed, userId);
    if (!result) {
      return error(res, '确认失败');
    }
    success(res, result, confirmed ? '已确认补差价' : '已拒绝');
  } catch (e: any) {
    error(res, e.message || '确认失败');
  }
});

router.post('/price-adjustments/:id/pay', (req: Request, res: Response) => {
  try {
    const result = markPriceAdjustmentPaid(req.params.id);
    if (!result) {
      return error(res, '支付失败');
    }
    success(res, result, '补差价已支付');
  } catch (e: any) {
    error(res, e.message || '支付失败');
  }
});

export default router;
