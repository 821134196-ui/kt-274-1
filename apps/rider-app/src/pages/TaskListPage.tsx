import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TaskStatus, TaskType } from '@laundry/common';

const TABS = [
  { value: 'all', label: '全部' },
  { value: 'pending', label: '待抢单' },
  { value: 'accepted', label: '已接单' },
  { value: 'in_progress', label: '进行中' },
  { value: 'completed', label: '已完成' }
];

const MOCK_TASKS = [
  {
    id: '1',
    type: TaskType.PICKUP,
    status: TaskStatus.PENDING,
    address: '浦东新区陆家嘴环路1000号',
    contactName: '张三',
    contactPhone: '138****8000',
    timeSlot: '14:00-16:00',
    garmentCount: 5,
    amount: 10,
    createdAt: new Date()
  },
  {
    id: '2',
    type: TaskType.DELIVERY,
    status: TaskStatus.ACCEPTED,
    address: '静安区南京西路1688号',
    contactName: '李四',
    contactPhone: '139****9000',
    timeSlot: '16:00-18:00',
    garmentCount: 3,
    amount: 12,
    createdAt: new Date()
  },
  {
    id: '3',
    type: TaskType.DELIVERY,
    status: TaskStatus.IN_PROGRESS,
    address: '徐汇区虹桥路1号',
    contactName: '王五',
    contactPhone: '137****7000',
    timeSlot: '14:00-16:00',
    garmentCount: 8,
    amount: 15,
    createdAt: new Date()
  },
  {
    id: '4',
    type: TaskType.PICKUP,
    status: TaskStatus.COMPLETED,
    address: '黄浦区人民大道200号',
    contactName: '赵六',
    contactPhone: '136****6000',
    timeSlot: '09:00-11:00',
    garmentCount: 2,
    amount: 8,
    createdAt: new Date(Date.now() - 3600000)
  }
];

export default function TaskListPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('all');

  const filteredTasks = MOCK_TASKS.filter(t => {
    if (activeTab === 'all') return true;
    return t.status === activeTab;
  });

  const getStatusTag = (status: TaskStatus, type: TaskType) => {
    const map: Record<string, { label: string; className: string }> = {
      [TaskStatus.PENDING]: { label: '待抢单', className: 'tag-warning' },
      [TaskStatus.ACCEPTED]: { label: '已接单', className: 'tag-primary' },
      [TaskStatus.IN_PROGRESS]: { label: '进行中', className: 'tag-primary' },
      [TaskStatus.COMPLETED]: { label: '已完成', className: 'tag-success' },
      [TaskStatus.CANCELLED]: { label: '已取消', className: 'tag-default' }
    };
    const info = map[status] || { label: status, className: 'tag-default' };
    return <span className={`tag ${info.className}`}>{type === TaskType.PICKUP ? '取件' : '送件'} · {info.label}</span>;
  };

  return (
    <div>
      <div style={{ position: 'sticky', top: 0, background: 'white', zIndex: 10, margin: -16, marginBottom: 16, padding: '0 16px' }}>
        <div style={{ display: 'flex', overflowX: 'auto', padding: '12px 0', gap: 8 }}>
          {TABS.map(tab => (
            <div
              key={tab.value}
              className={`chip ${activeTab === tab.value ? 'active' : ''}`}
              style={{ whiteSpace: 'nowrap', margin: 0 }}
              onClick={() => setActiveTab(tab.value)}
            >
              {tab.label}
            </div>
          ))}
        </div>
      </div>

      {filteredTasks.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📋</div>
          <div>暂无任务</div>
        </div>
      ) : (
        filteredTasks.map(task => (
          <div
            key={task.id}
            className={`card task-card ${task.type === TaskType.DELIVERY ? 'type-delivery' : ''}`}
            onClick={() => navigate(`/tasks/${task.id}`)}
          >
            <div className="row-between mb-12">
              {getStatusTag(task.status, task.type)}
              <span className="text-primary-color font-semibold text-lg">¥{task.amount}</span>
            </div>

            <div className="row mb-8">
              <span style={{ fontSize: 18, marginRight: 8 }}>📍</span>
              <div>
                <div className="font-medium">{task.address}</div>
                <div className="text-sm text-secondary mt-4">
                  {task.contactName} {task.contactPhone}
                </div>
              </div>
            </div>

            <div className="row mb-8">
              <span style={{ fontSize: 18, marginRight: 8 }}>⏰</span>
              <div className="text-sm text-secondary">预约时段：{task.timeSlot}</div>
            </div>

            <div className="row-between">
              <span className="text-sm text-secondary">📦 {task.garmentCount}件衣物</span>
              {task.status === TaskStatus.PENDING && (
                <button
                  className="btn btn-primary"
                  style={{ padding: '6px 16px', fontSize: 14 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    alert('抢单成功！');
                  }}
                >
                  立即抢单
                </button>
              )}
              {task.status === TaskStatus.ACCEPTED && (
                <button
                  className="btn btn-primary"
                  style={{ padding: '6px 16px', fontSize: 14 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/tasks/${task.id}`);
                  }}
                >
                  开始任务
                </button>
              )}
              {task.status === TaskStatus.IN_PROGRESS && (
                <button
                  className="btn btn-warning"
                  style={{ padding: '6px 16px', fontSize: 14 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/tasks/${task.id}`);
                  }}
                >
                  继续任务
                </button>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
