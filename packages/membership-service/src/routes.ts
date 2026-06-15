import express, { Request, Response, Router } from 'express';
import {
  CreateAddressRequest,
  UpdateAddressRequest,
  RechargeRequest,
  PurchaseTimesCardRequest,
  ReconciliationRequest,
  StoreSortRequest,
  ApiResponse,
  CouponStatus,
  UserRole,
  ID
} from '@laundry/common';
import {
  loginOrRegister,
  getUserById,
  createAddress,
  updateAddress,
  deleteAddress,
  getUserAddresses,
  getMembershipInfo,
  rechargeStoredValue,
  purchaseTimesCard,
  getUserCoupons,
  getStores,
  getStoreById,
  getStoreDailyTasks,
  sortGarments,
  generateReconciliation,
  getStoreGarments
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

router.post('/auth/login', (req: Request, res: Response) => {
  try {
    const { phone, code, role } = req.body;
    const result = loginOrRegister(phone, role || UserRole.CUSTOMER);
    success(res, { token: result.token, userId: result.user.id, role: result.user.role }, '登录成功');
  } catch (e: any) {
    error(res, e.message || '登录失败');
  }
});

router.get('/auth/me', (req: Request, res: Response) => {
  try {
    const userId = req.headers['x-user-id'] as ID;
    if (!userId) {
      return error(res, '未登录', 401);
    }
    const user = getUserById(userId);
    if (!user) {
      return error(res, '用户不存在', 404);
    }
    success(res, user);
  } catch (e: any) {
    error(res, e.message || '获取用户信息失败');
  }
});

router.get('/users/addresses', (req: Request, res: Response) => {
  try {
    const userId = req.headers['x-user-id'] as ID;
    if (!userId) {
      return error(res, '未登录', 401);
    }
    const result = getUserAddresses(userId);
    success(res, result);
  } catch (e: any) {
    error(res, e.message || '获取地址列表失败');
  }
});

router.post('/users/addresses', (req: Request, res: Response) => {
  try {
    const userId = req.headers['x-user-id'] as ID;
    if (!userId) {
      return error(res, '未登录', 401);
    }
    const body = req.body as CreateAddressRequest;
    const result = createAddress(userId, body);
    success(res, result, '地址添加成功');
  } catch (e: any) {
    error(res, e.message || '添加地址失败');
  }
});

router.put('/users/addresses', (req: Request, res: Response) => {
  try {
    const userId = req.headers['x-user-id'] as ID;
    if (!userId) {
      return error(res, '未登录', 401);
    }
    const body = req.body as UpdateAddressRequest;
    const result = updateAddress(userId, body);
    if (!result) {
      return error(res, '更新地址失败');
    }
    success(res, result, '地址更新成功');
  } catch (e: any) {
    error(res, e.message || '更新地址失败');
  }
});

router.delete('/users/addresses/:id', (req: Request, res: Response) => {
  try {
    const userId = req.headers['x-user-id'] as ID;
    if (!userId) {
      return error(res, '未登录', 401);
    }
    const result = deleteAddress(userId, req.params.id);
    if (!result) {
      return error(res, '删除地址失败');
    }
    success(res, null, '地址已删除');
  } catch (e: any) {
    error(res, e.message || '删除地址失败');
  }
});

router.get('/membership/info', (req: Request, res: Response) => {
  try {
    const userId = req.headers['x-user-id'] as ID;
    if (!userId) {
      return error(res, '未登录', 401);
    }
    const result = getMembershipInfo(userId);
    if (!result) {
      return error(res, '会员信息不存在', 404);
    }
    success(res, result);
  } catch (e: any) {
    error(res, e.message || '获取会员信息失败');
  }
});

router.post('/membership/recharge', (req: Request, res: Response) => {
  try {
    const userId = req.headers['x-user-id'] as ID;
    if (!userId) {
      return error(res, '未登录', 401);
    }
    const body = req.body as RechargeRequest;
    const result = rechargeStoredValue(userId, body);
    if (!result) {
      return error(res, '充值失败');
    }
    success(res, result, '充值成功');
  } catch (e: any) {
    error(res, e.message || '充值失败');
  }
});

router.post('/membership/times-cards/purchase', (req: Request, res: Response) => {
  try {
    const userId = req.headers['x-user-id'] as ID;
    if (!userId) {
      return error(res, '未登录', 401);
    }
    const body = req.body as any;
    const result = purchaseTimesCard(userId, body);
    success(res, result, '购买成功');
  } catch (e: any) {
    error(res, e.message || '购买次卡失败');
  }
});

router.get('/membership/coupons', (req: Request, res: Response) => {
  try {
    const userId = req.headers['x-user-id'] as ID;
    if (!userId) {
      return error(res, '未登录', 401);
    }
    const status = req.query.status as CouponStatus | undefined;
    const result = getUserCoupons(userId, status);
    success(res, result);
  } catch (e: any) {
    error(res, e.message || '获取优惠券失败');
  }
});

router.get('/stores', (_req: Request, res: Response) => {
  try {
    const result = getStores();
    success(res, result);
  } catch (e: any) {
    error(res, e.message || '获取门店列表失败');
  }
});

router.get('/stores/:id', (req: Request, res: Response) => {
  try {
    const result = getStoreById(req.params.id);
    if (!result) {
      return error(res, '门店不存在', 404);
    }
    success(res, result);
  } catch (e: any) {
    error(res, e.message || '获取门店信息失败');
  }
});

router.get('/stores/:id/daily-tasks', (req: Request, res: Response) => {
  try {
    const result = getStoreDailyTasks(req.params.id);
    success(res, result);
  } catch (e: any) {
    error(res, e.message || '获取门店任务失败');
  }
});

router.get('/stores/:id/garments', (req: Request, res: Response) => {
  try {
    const result = getStoreGarments(req.params.id);
    success(res, result);
  } catch (e: any) {
    error(res, e.message || '获取门店衣物失败');
  }
});

router.post('/stores/:id/sort', (req: Request, res: Response) => {
  try {
    const body = req.body as StoreSortRequest;
    const result = sortGarments(req.params.id, body.garmentIds, body.targetStoreId);
    if (!result) {
      return error(res, '分拣失败');
    }
    success(res, null, '分拣完成');
  } catch (e: any) {
    error(res, e.message || '分拣失败');
  }
});

router.get('/stores/:id/reconciliation', (req: Request, res: Response) => {
  try {
    const date = (req.query.date as string) || new Date().toISOString().split('T')[0];
    const request: ReconciliationRequest = { storeId: req.params.id, date };
    const result = generateReconciliation(request);
    success(res, result);
  } catch (e: any) {
    error(res, e.message || '获取对账数据失败');
  }
});

router.get('/admin/reconciliation', (req: Request, res: Response) => {
  try {
    const date = (req.query.date as string) || new Date().toISOString().split('T')[0];
    const request: ReconciliationRequest = { date };
    if (req.query.storeId) request.storeId = req.query.storeId as ID;
    if (req.query.factoryId) request.factoryId = req.query.factoryId as ID;
    const result = generateReconciliation(request);
    success(res, result);
  } catch (e: any) {
    error(res, e.message || '获取对账数据失败');
  }
});

export default router;
