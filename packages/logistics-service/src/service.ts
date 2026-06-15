import {
  Appointment,
  RiderTask,
  RiderTaskResponse,
  TaskStatus,
  TaskType,
  AvailableTimeSlotsRequest,
  AvailableTimeSlotsResponse,
  RescheduleAppointmentRequest,
  ID,
  OrderStatus
} from '@laundry/common';
import {
  AppointmentRepository,
  RiderTaskRepository,
  TimeSlotRepository,
  createNewId
} from './repository';

export function getAvailableTimeSlots(
  request: AvailableTimeSlotsRequest
): AvailableTimeSlotsResponse[] {
  const result: AvailableTimeSlotsResponse[] = [];

  if (request.date) {
    const slots = TimeSlotRepository.getAvailableSlots(request.date);
    result.push({
      date: request.date,
      slots: slots.map(s => ({
        startTime: s.startTime,
        endTime: s.endTime,
        available: s.booked < s.capacity,
        capacity: s.capacity,
        booked: s.booked
      }))
    });
  } else if (request.startDate && request.endDate) {
    const slotsMap = TimeSlotRepository.getAvailableSlotsInRange(request.startDate, request.endDate);
    slotsMap.forEach((slots, date) => {
      result.push({
        date,
        slots: slots.map(s => ({
          startTime: s.startTime,
          endTime: s.endTime,
          available: s.booked < s.capacity,
          capacity: s.capacity,
          booked: s.booked
        }))
      });
    });
  } else {
    const today = new Date().toISOString().split('T')[0];
    const slots = TimeSlotRepository.getAvailableSlots(today);
    result.push({
      date: today,
      slots: slots.map(s => ({
        startTime: s.startTime,
        endTime: s.endTime,
        available: s.booked < s.capacity,
        capacity: s.capacity,
        booked: s.booked
      }))
    });
  }

  return result;
}

export function rescheduleAppointment(
  appointmentId: ID,
  request: RescheduleAppointmentRequest
): Appointment | null {
  const appointment = AppointmentRepository.findById(appointmentId);
  if (!appointment) return null;

  if (appointment.rescheduleCount >= 3) {
    return null;
  }

  const newTimeSlot = {
    date: request.timeSlot.date,
    startTime: request.timeSlot.startTime,
    endTime: request.timeSlot.endTime,
    capacity: 10,
    booked: 1
  };

  return AppointmentRepository.reschedule(appointmentId, newTimeSlot, request.reason) || null;
}

export function createRiderTask(
  orderId: ID,
  appointmentId: ID,
  type: TaskType,
  addressId: ID
): RiderTask {
  const now = new Date();
  const task: RiderTask = {
    id: createNewId(),
    riderId: '' as ID,
    orderId,
    appointmentId,
    type,
    status: TaskStatus.PENDING,
    pickupAddressId: type === TaskType.PICKUP ? addressId : undefined,
    deliveryAddressId: type === TaskType.DELIVERY ? addressId : undefined,
    assignedAt: now,
    routePoints: [],
    createdAt: now,
    updatedAt: now
  };

  RiderTaskRepository.save(task);
  return task;
}

export function acceptRiderTask(taskId: ID, riderId: ID): RiderTask | null {
  const task = RiderTaskRepository.acceptTask(taskId, riderId);
  if (!task) return null;

  const appointment = AppointmentRepository.findById(task.appointmentId);
  if (appointment) {
    AppointmentRepository.assignRider(task.appointmentId, riderId);
  }

  return task;
}

export function startRiderTask(taskId: ID): RiderTask | null {
  return RiderTaskRepository.startTask(taskId) || null;
}

export function completeRiderTask(
  taskId: ID,
  photos?: string[],
  remark?: string
): RiderTask | null {
  const task = RiderTaskRepository.completeTask(taskId, photos);
  if (!task) return null;

  const appointment = AppointmentRepository.findById(task.appointmentId);
  if (appointment) {
    AppointmentRepository.updateStatus(task.appointmentId, TaskStatus.COMPLETED, new Date());
    if (photos && photos.length > 0) {
      AppointmentRepository.addPhotos(task.appointmentId, photos);
    }
  }

  return task;
}

export function updateTaskLocation(
  taskId: ID,
  longitude: number,
  latitude: number
): RiderTask | null {
  return RiderTaskRepository.updateLocation(taskId, longitude, latitude) || null;
}

export function getRiderTasks(
  riderId: ID,
  status?: TaskStatus
): RiderTaskResponse[] {
  const tasks = RiderTaskRepository.findByRiderId(riderId, status);
  return tasks.map(t => ({
    id: t.id,
    orderId: t.orderId,
    orderNo: `ORD${t.orderId.substring(0, 8).toUpperCase()}`,
    type: t.type,
    status: t.status,
    address: t.pickupAddressId || t.deliveryAddressId || '',
    contactName: '',
    contactPhone: '',
    timeSlot: '',
    garmentCount: 0,
    assignedAt: t.assignedAt
  }));
}

export function getPendingRiderTasks(type?: TaskType): RiderTaskResponse[] {
  const tasks = RiderTaskRepository.findPendingTasks(type);
  return tasks.map(t => ({
    id: t.id,
    orderId: t.orderId,
    orderNo: `ORD${t.orderId.substring(0, 8).toUpperCase()}`,
    type: t.type,
    status: t.status,
    address: t.pickupAddressId || t.deliveryAddressId || '',
    contactName: '',
    contactPhone: '',
    timeSlot: '',
    garmentCount: 0,
    assignedAt: t.assignedAt
  }));
}

export function getTaskDetail(taskId: ID): RiderTask | null {
  return RiderTaskRepository.findById(taskId) || null;
}

export { AppointmentRepository, RiderTaskRepository, TimeSlotRepository };
