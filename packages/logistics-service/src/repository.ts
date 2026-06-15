import {
  Appointment,
  RiderTask,
  TimeSlot,
  TaskStatus,
  TaskType,
  ID
} from '@laundry/common';
import { v4 as uuidv4 } from 'uuid';

const appointments = new Map<ID, Appointment>();
const riderTasks = new Map<ID, RiderTask>();
const timeSlots = new Map<string, TimeSlot>();

function createNewId(): ID {
  return uuidv4();
}

function getSlotKey(date: string, startTime: string, endTime: string): string {
  return `${date}_${startTime}_${endTime}`;
}

function generateTimeSlotsForDate(dateStr: string): TimeSlot[] {
  const slots: TimeSlot[] = [];
  const timeRanges = [
    { start: '09:00', end: '11:00' },
    { start: '11:00', end: '13:00' },
    { start: '14:00', end: '16:00' },
    { start: '16:00', end: '18:00' },
    { start: '18:00', end: '20:00' }
  ];

  timeRanges.forEach(range => {
    const key = getSlotKey(dateStr, range.start, range.end);
    if (!timeSlots.has(key)) {
      timeSlots.set(key, {
        date: dateStr,
        startTime: range.start,
        endTime: range.end,
        capacity: 10,
        booked: 0
      });
    }
    slots.push(timeSlots.get(key)!);
  });

  return slots;
}

export const AppointmentRepository = {
  save(appointment: Appointment): Appointment {
    appointments.set(appointment.id, appointment);
    return appointment;
  },

  findById(id: ID): Appointment | undefined {
    return appointments.get(id);
  },

  findByOrderId(orderId: ID): Appointment[] {
    return Array.from(appointments.values()).filter(a => a.orderId === orderId);
  },

  findByRiderId(riderId: ID): Appointment[] {
    return Array.from(appointments.values()).filter(a => a.riderId === riderId);
  },

  findByStatus(status: TaskStatus): Appointment[] {
    return Array.from(appointments.values()).filter(a => a.status === status);
  },

  assignRider(appointmentId: ID, riderId: ID): Appointment | undefined {
    const appt = appointments.get(appointmentId);
    if (!appt) return undefined;
    appt.riderId = riderId;
    appt.status = TaskStatus.ACCEPTED;
    appt.updatedAt = new Date();
    return appt;
  },

  updateStatus(appointmentId: ID, status: TaskStatus, actualTime?: Date): Appointment | undefined {
    const appt = appointments.get(appointmentId);
    if (!appt) return undefined;
    appt.status = status;
    if (actualTime) appt.actualTime = actualTime;
    appt.updatedAt = new Date();
    return appt;
  },

  addPhotos(appointmentId: ID, photos: string[]): Appointment | undefined {
    const appt = appointments.get(appointmentId);
    if (!appt) return undefined;
    appt.photos = [...appt.photos, ...photos];
    appt.updatedAt = new Date();
    return appt;
  },

  reschedule(appointmentId: ID, newTimeSlot: TimeSlot, reason?: string): Appointment | undefined {
    const appt = appointments.get(appointmentId);
    if (!appt) return undefined;

    const oldKey = getSlotKey(appt.timeSlot.date, appt.timeSlot.startTime, appt.timeSlot.endTime);
    const oldSlot = timeSlots.get(oldKey);
    if (oldSlot && oldSlot.booked > 0) {
      oldSlot.booked--;
    }

    const newKey = getSlotKey(newTimeSlot.date, newTimeSlot.startTime, newTimeSlot.endTime);
    const newSlot = timeSlots.get(newKey);
    if (newSlot) {
      newSlot.booked++;
    }

    appt.timeSlot = newTimeSlot;
    appt.rescheduledFrom = appointmentId;
    appt.rescheduleCount++;
    appt.status = TaskStatus.PENDING;
    appt.remark = reason || appt.remark;
    appt.updatedAt = new Date();
    appt.riderId = undefined;

    return appt;
  }
};

export const RiderTaskRepository = {
  save(task: RiderTask): RiderTask {
    riderTasks.set(task.id, task);
    return task;
  },

  findById(id: ID): RiderTask | undefined {
    return riderTasks.get(id);
  },

  findByRiderId(riderId: ID, status?: TaskStatus): RiderTask[] {
    let result = Array.from(riderTasks.values()).filter(t => t.riderId === riderId);
    if (status) {
      result = result.filter(t => t.status === status);
    }
    return result.sort((a, b) => (a.assignedAt?.getTime() || 0) - (b.assignedAt?.getTime() || 0));
  },

  findByOrderId(orderId: ID): RiderTask[] {
    return Array.from(riderTasks.values()).filter(t => t.orderId === orderId);
  },

  findByStatus(status: TaskStatus): RiderTask[] {
    return Array.from(riderTasks.values()).filter(t => t.status === status);
  },

  findPendingTasks(type?: TaskType): RiderTask[] {
    let result = Array.from(riderTasks.values()).filter(t => t.status === TaskStatus.PENDING);
    if (type) {
      result = result.filter(t => t.type === type);
    }
    return result.sort((a, b) => (a.assignedAt?.getTime() || 0) - (b.assignedAt?.getTime() || 0));
  },

  acceptTask(taskId: ID, riderId: ID): RiderTask | undefined {
    const task = riderTasks.get(taskId);
    if (!task) return undefined;
    task.riderId = riderId;
    task.status = TaskStatus.ACCEPTED;
    task.acceptedAt = new Date();
    task.updatedAt = new Date();
    return task;
  },

  startTask(taskId: ID): RiderTask | undefined {
    const task = riderTasks.get(taskId);
    if (!task) return undefined;
    task.status = TaskStatus.IN_PROGRESS;
    task.startedAt = new Date();
    task.updatedAt = new Date();
    return task;
  },

  completeTask(taskId: ID, photos?: string[]): RiderTask | undefined {
    const task = riderTasks.get(taskId);
    if (!task) return undefined;
    task.status = TaskStatus.COMPLETED;
    task.completedAt = new Date();
    task.updatedAt = new Date();
    return task;
  },

  cancelTask(taskId: ID, reason?: string): RiderTask | undefined {
    const task = riderTasks.get(taskId);
    if (!task) return undefined;
    task.status = TaskStatus.CANCELLED;
    task.cancelledAt = new Date();
    task.updatedAt = new Date();
    return task;
  },

  updateLocation(taskId: ID, longitude: number, latitude: number): RiderTask | undefined {
    const task = riderTasks.get(taskId);
    if (!task) return undefined;
    const location = { longitude, latitude, timestamp: new Date() };
    task.currentLocation = location;
    task.routePoints = task.routePoints || [];
    task.routePoints.push(location);
    task.updatedAt = new Date();
    return task;
  }
};

export const TimeSlotRepository = {
  getAvailableSlots(date: string): TimeSlot[] {
    return generateTimeSlotsForDate(date);
  },

  getAvailableSlotsInRange(startDate: string, endDate: string): Map<string, TimeSlot[]> {
    const result = new Map<string, TimeSlot[]>();
    const start = new Date(startDate);
    const end = new Date(endDate);

    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      const dateStr = d.toISOString().split('T')[0];
      result.set(dateStr, generateTimeSlotsForDate(dateStr));
    }

    return result;
  },

  bookSlot(date: string, startTime: string, endTime: string): boolean {
    const key = getSlotKey(date, startTime, endTime);
    const slot = timeSlots.get(key);
    if (!slot || slot.booked >= slot.capacity) {
      return false;
    }
    slot.booked++;
    return true;
  },

  releaseSlot(date: string, startTime: string, endTime: string): void {
    const key = getSlotKey(date, startTime, endTime);
    const slot = timeSlots.get(key);
    if (slot && slot.booked > 0) {
      slot.booked--;
    }
  }
};

export { createNewId };
