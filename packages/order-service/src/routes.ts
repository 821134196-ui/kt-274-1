import express, { Request, Response, Router } from 'express';
import {
  EstimatePriceRequest,
  CreateOrderRequest,
  CreateReviewRequest,
  CancelOrderRequest,
  PayRequest,
  ApiResponse,
  OrderStatus,
  PaymentMethod,
  ID
} from '@laundry/common';
import {
  createOrder,
  getOrderDetail,
  cancelOrder,
  payOrder,
  createReview,
  updateOrderStatus,
  getUserOrders,
  getOrderTrack,
  estimatePrice,
  OrderRepository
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

router.post('/orders/estimate', (req: Request, res: Response) => {
  try {
    const body = req.body as EstimatePriceRequest;
    const result = estimatePrice(body);
    success(res, result);
  } catch (e: any) {
    error(res, e.message || '估价失败');
  }
});

router.post('/orders', (req: Request, res: Response) => {
  try {
    const userId = req.headers['x-user-id'] as ID;
    if (!userId) {
      return error(res, '未登录', 401);
    }
    const body = req.body as CreateOrderRequest;
    const result = createOrder(userId, body);
    success(res, result, '下单成功');
  } catch (e: any) {
    error(res, e.message || '下单失败');
  }
});

router.get('/orders', (req: Request, res: Response) => {
  try {
    const userId = req.headers['x-user-id'] as ID;
    if (!userId) {
      return error(res, '未登录', 401);
    }
    const status = req.query.status as OrderStatus | undefined;
    const page = parseInt(req.query.page as string) || 1;
    const pageSize = parseInt(req.query.pageSize as string) || 20;
    const result = getUserOrders(userId, status, page, pageSize);
    success(res, result);
  } catch (e: any) {
    error(res, e.message || '获取订单列表失败');
  }
});

router.get('/orders/:id', (req: Request, res: Response) => {
  try {
    const result = getOrderDetail(req.params.id);
    if (!result) {
      return error(res, '订单不存在', 404);
    }
    success(res, result);
  } catch (e: any) {
    error(res, e.message || '获取订单详情失败');
  }
});

router.get('/orders/:id/track', (req: Request, res: Response) => {
  try {
    const result = getOrderTrack(req.params.id);
    if (!result) {
      return error(res, '订单不存在', 404);
    }
    success(res, result);
  } catch (e: any) {
    error(res, e.message || '获取订单轨迹失败');
  }
});

router.post('/orders/:id/cancel', (req: Request, res: Response) => {
  try {
    const userId = req.headers['x-user-id'] as ID;
    const body = req.body as CancelOrderRequest;
    const result = cancelOrder(req.params.id, body, userId);
    if (!result) {
      return error(res, '取消订单失败');
    }
    success(res, result, '取消成功');
  } catch (e: any) {
    error(res, e.message || '取消订单失败');
  }
});

router.post('/orders/:id/pay', (req: Request, res: Response) => {
  try {
    const userId = req.headers['x-user-id'] as ID;
    if (!userId) {
      return error(res, '未登录', 401);
    }
    const body = req.body as PayRequest;
    const order = OrderRepository.findById(req.params.id);
    if (!order) {
      return error(res, '订单不存在', 404);
    }
    const amount = body.amount || order.pricing.pendingAmount;
    const result = payOrder(req.params.id, amount, body.method, userId);
    success(res, { paymentId: result.id, status: result.status }, '支付成功');
  } catch (e: any) {
    error(res, e.message || '支付失败');
  }
});

router.post('/orders/:id/review', (req: Request, res: Response) => {
  try {
    const userId = req.headers['x-user-id'] as ID;
    if (!userId) {
      return error(res, '未登录', 401);
    }
    const body = req.body as CreateReviewRequest;
    body.orderId = req.params.id;
    const result = createReview(userId, body);
    success(res, result, '评价成功');
  } catch (e: any) {
    error(res, e.message || '评价失败');
  }
});

router.post('/orders/:id/status', (req: Request, res: Response) => {
  try {
    const userId = req.headers['x-user-id'] as ID;
    const { status, remark } = req.body;
    const result = updateOrderStatus(req.params.id, status, userId, undefined, remark);
    if (!result) {
      return error(res, '更新状态失败');
    }
    success(res, result, '状态更新成功');
  } catch (e: any) {
    error(res, e.message || '更新状态失败');
  }
});

export default router;
