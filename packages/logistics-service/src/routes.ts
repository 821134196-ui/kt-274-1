import express, { Request, Response, Router } from 'express';
import {
  AvailableTimeSlotsRequest,
  RescheduleAppointmentRequest,
  AcceptTaskRequest,
  CompleteTaskRequest,
  UpdateTaskLocationRequest,
  ApiResponse,
  TaskStatus,
  TaskType,
  ID
} from '@laundry/common';
import {
  getAvailableTimeSlots,
  rescheduleAppointment,
  acceptRiderTask,
  startRiderTask,
  completeRiderTask,
  updateTaskLocation,
  getRiderTasks,
  getPendingRiderTasks,
  getTaskDetail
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

router.get('/appointments/available', (req: Request, res: Response) => {
  try {
    const request: AvailableTimeSlotsRequest = {
      type: (req.query.type as 'pickup' | 'delivery') || 'pickup',
      date: req.query.date as string,
      startDate: req.query.startDate as string,
      endDate: req.query.endDate as string
    };
    const result = getAvailableTimeSlots(request);
    success(res, result);
  } catch (e: any) {
    error(res, e.message || '获取可用时段失败');
  }
});

router.post('/appointments/:id/reschedule', (req: Request, res: Response) => {
  try {
    const body = req.body as RescheduleAppointmentRequest;
    const result = rescheduleAppointment(req.params.id, body);
    if (!result) {
      return error(res, '改约失败');
    }
    success(res, result, '改约成功');
  } catch (e: any) {
    error(res, e.message || '改约失败');
  }
});

router.get('/riders/tasks', (req: Request, res: Response) => {
  try {
    const riderId = req.headers['x-rider-id'] as ID;
    if (!riderId) {
      return error(res, '未登录', 401);
    }
    const status = req.query.status as TaskStatus | undefined;
    const result = getRiderTasks(riderId, status);
    success(res, result);
  } catch (e: any) {
    error(res, e.message || '获取任务列表失败');
  }
});

router.get('/riders/tasks/pending', (req: Request, res: Response) => {
  try {
    const type = req.query.type as TaskType | undefined;
    const result = getPendingRiderTasks(type);
    success(res, result);
  } catch (e: any) {
    error(res, e.message || '获取待接单任务失败');
  }
});

router.get('/riders/tasks/:id', (req: Request, res: Response) => {
  try {
    const result = getTaskDetail(req.params.id);
    if (!result) {
      return error(res, '任务不存在', 404);
    }
    success(res, result);
  } catch (e: any) {
    error(res, e.message || '获取任务详情失败');
  }
});

router.post('/riders/tasks/:id/accept', (req: Request, res: Response) => {
  try {
    const riderId = req.headers['x-rider-id'] as ID;
    if (!riderId) {
      return error(res, '未登录', 401);
    }
    const result = acceptRiderTask(req.params.id, riderId);
    if (!result) {
      return error(res, '接单失败');
    }
    success(res, result, '接单成功');
  } catch (e: any) {
    error(res, e.message || '接单失败');
  }
});

router.post('/riders/tasks/:id/start', (req: Request, res: Response) => {
  try {
    const result = startRiderTask(req.params.id);
    if (!result) {
      return error(res, '开始任务失败');
    }
    success(res, result, '已开始任务');
  } catch (e: any) {
    error(res, e.message || '开始任务失败');
  }
});

router.post('/riders/tasks/:id/complete', (req: Request, res: Response) => {
  try {
    const body = req.body as CompleteTaskRequest;
    const result = completeRiderTask(req.params.id, body.photos, body.remark);
    if (!result) {
      return error(res, '完成任务失败');
    }
    success(res, result, '任务已完成');
  } catch (e: any) {
    error(res, e.message || '完成任务失败');
  }
});

router.post('/riders/tasks/:id/location', (req: Request, res: Response) => {
  try {
    const body = req.body as UpdateTaskLocationRequest;
    const result = updateTaskLocation(req.params.id, body.longitude, body.latitude);
    if (!result) {
      return error(res, '更新位置失败');
    }
    success(res, result, '位置已更新');
  } catch (e: any) {
    error(res, e.message || '更新位置失败');
  }
});

export default router;
