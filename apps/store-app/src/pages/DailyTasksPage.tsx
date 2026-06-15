import React, { useState } from 'react';

interface DailyTask {
  id: string;
  orderNo: string;
  type: '取件' | '送件' | '分拣' | '质检';
  customer: string;
  phone: string;
  address: string;
  garmentCount: number;
  timeSlot: string;
  status: '待处理' | '进行中' | '已完成' | '已取消' | '异常';
  priority: '普通' | '加急' | '特急';
  assignedTo?: string;
  remark?: string;
  createdAt: Date;
}

const MOCK_TASKS: DailyTask[] = [
  { id: '1', orderNo: 'LY202406150001', type: '取件', customer: '张三', phone: '138****8000', address: '浦东新区陆家嘴环路1000号', garmentCount: 5, timeSlot: '14:00-16:00', status: '待处理', priority: '普通', createdAt: new Date() },
  { id: '2', orderNo: 'LY202406150002', type: '送件', customer: '李四', phone: '139****9000', address: '静安区南京西路1688号', garmentCount: 3, timeSlot: '16:00-18:00', status: '进行中', priority: '加急', assignedTo: '骑手小王', createdAt: new Date() },
  { id: '3', orderNo: 'LY202406150003', type: '分拣', customer: '-', phone: '-', address: '门店分拣区', garmentCount: 12, timeSlot: '-', status: '待处理', priority: '普通', createdAt: new Date() },
  { id: '4', orderNo: 'LY202406150004', type: '送件', customer: '王五', phone: '137****7000', address: '徐汇区虹桥路1号', garmentCount: 8, timeSlot: '14:00-16:00', status: '已完成', priority: '普通', assignedTo: '骑手小李', createdAt: new Date() },
  { id: '5', orderNo: 'LY202406150005', type: '取件', customer: '赵六', phone: '136****6000', address: '黄浦区人民大道200号', garmentCount: 2, timeSlot: '09:00-11:00', status: '异常', priority: '特急', remark: '联系不上客户', createdAt: new Date() },
  { id: '6', orderNo: 'LY202406150006', type: '质检', customer: '-', phone: '-', address: '门店质检区', garmentCount: 20, timeSlot: '-', status: '进行中', priority: '普通', assignedTo: '质检员小张', createdAt: new Date() }
];

export default function DailyTasksPage() {
  const [tasks, setTasks] = useState<DailyTask[]>(MOCK_TASKS);
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [searchText, setSearchText] = useState('');

  const filteredTasks = tasks.filter(t => {
    if (statusFilter !== 'all' && t.status !== statusFilter) return false;
    if (typeFilter !== 'all' && t.type !== typeFilter) return false;
    if (searchText && !t.orderNo.includes(searchText) && !t.customer.includes(searchText)) return false;
    return true;
  });

  const handleComplete = (id: string) => {
    if (confirm('确认完成此任务？')) {
      setTasks(prev => prev.map(t => t.id === id ? { ...t, status: '已完成' as const } : t));
    }
  };

  const handleAssign = (id: string) => {
    const rider = prompt('请输入骑手姓名：');
    if (rider) {
      setTasks(prev => prev.map(t => t.id === id ? { ...t, status: '进行中' as const, assignedTo: `骑手${rider}` } : t));
    }
  };

  const stats = [
    { label: '今日总任务', value: tasks.length, color: 'primary' },
    { label: '待处理', value: tasks.filter(t => t.status === '待处理').length, color: 'warning' },
    { label: '进行中', value: tasks.filter(t => t.status === '进行中').length, color: 'primary' },
    { label: '已完成', value: tasks.filter(t => t.status === '已完成').length, color: 'success' },
    { label: '异常', value: tasks.filter(t => t.status === '异常').length, color: 'danger' }
  ];

  const getStatusTag = (status: string) => {
    const map: Record<string, string> = {
      '待处理': 'tag-warning',
      '进行中': 'tag-primary',
      '已完成': 'tag-success',
      '已取消': 'tag-default',
      '异常': 'tag-danger'
    };
    return map[status] || 'tag-default';
  };

  const getPriorityTag = (priority: string) => {
    const map: Record<string, string> = {
      '普通': 'tag-default',
      '加急': 'tag-warning',
      '特急': 'tag-danger'
    };
    return map[priority] || 'tag-default';
  };

  const getTypeTag = (type: string) => {
    const map: Record<string, string> = {
      '取件': 'tag-info',
      '送件': 'tag-primary',
      '分拣': 'tag-default',
      '质检': 'tag-success'
    };
    return map[type] || 'tag-default';
  };

  return (
    <div>
      <div className="stat-cards">
        {stats.map(s => (
          <div key={s.label} className="stat-card">
            <div className="stat-label">{s.label}</div>
            <div className={`stat-value ${s.color}`}>{s.value}</div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="search-bar" style={{ flexWrap: 'wrap' }}>
          <input
            className="form-input"
            style={{ maxWidth: 240 }}
            placeholder="搜索订单号/客户名"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
          <div className="chip-group">
            <div className={`chip ${typeFilter === 'all' ? 'active' : ''}`} onClick={() => setTypeFilter('all')}>全部类型</div>
            <div className={`chip ${typeFilter === '取件' ? 'active' : ''}`} onClick={() => setTypeFilter('取件')}>取件</div>
            <div className={`chip ${typeFilter === '送件' ? 'active' : ''}`} onClick={() => setTypeFilter('送件')}>送件</div>
            <div className={`chip ${typeFilter === '分拣' ? 'active' : ''}`} onClick={() => setTypeFilter('分拣')}>分拣</div>
            <div className={`chip ${typeFilter === '质检' ? 'active' : ''}`} onClick={() => setTypeFilter('质检')}>质检</div>
          </div>
          <div className="chip-group">
            <div className={`chip ${statusFilter === 'all' ? 'active' : ''}`} onClick={() => setStatusFilter('all')}>全部状态</div>
            <div className={`chip ${statusFilter === '待处理' ? 'active' : ''}`} onClick={() => setStatusFilter('待处理')}>待处理</div>
            <div className={`chip ${statusFilter === '进行中' ? 'active' : ''}`} onClick={() => setStatusFilter('进行中')}>进行中</div>
            <div className={`chip ${statusFilter === '已完成' ? 'active' : ''}`} onClick={() => setStatusFilter('已完成')}>已完成</div>
            <div className={`chip ${statusFilter === '异常' ? 'active' : ''}`} onClick={() => setStatusFilter('异常')}>异常</div>
          </div>
        </div>

        <table className="table">
          <thead>
            <tr>
              <th>订单号</th>
              <th>任务类型</th>
              <th>客户</th>
              <th>地址</th>
              <th>件数</th>
              <th>预约时段</th>
              <th>优先级</th>
              <th>状态</th>
              <th>执行人</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            {filteredTasks.length === 0 ? (
              <tr>
                <td colSpan={10}>
                  <div className="empty-state" style={{ padding: 40 }}>暂无任务</div>
                </td>
              </tr>
            ) : (
              filteredTasks.map(t => (
                <tr key={t.id}>
                  <td className="font-medium">{t.orderNo}</td>
                  <td>
                    <span className={`tag ${getTypeTag(t.type)}`}>{t.type}</span>
                  </td>
                  <td>
                    {t.customer !== '-' && (
                      <>
                        <div>{t.customer}</div>
                        <div className="text-xs text-secondary">{t.phone}</div>
                      </>
                    )}
                    {t.customer === '-' && <span className="text-secondary">-</span>}
                  </td>
                  <td style={{ maxWidth: 200 }}>{t.address}</td>
                  <td>{t.garmentCount}件</td>
                  <td>{t.timeSlot}</td>
                  <td>
                    <span className={`tag ${getPriorityTag(t.priority)}`}>{t.priority}</span>
                  </td>
                  <td>
                    <span className={`tag ${getStatusTag(t.status)}`}>{t.status}</span>
                  </td>
                  <td>{t.assignedTo || '-'}</td>
                  <td>
                    <div className="row" style={{ gap: 6 }}>
                      {(t.status === '待处理') && (
                        <>
                          <button className="btn btn-sm btn-primary" onClick={() => handleAssign(t.id)}>
                            分配
                          </button>
                          <button className="btn btn-sm btn-success" onClick={() => handleComplete(t.id)}>
                            完成
                          </button>
                        </>
                      )}
                      {t.status === '进行中' && (
                        <button className="btn btn-sm btn-success" onClick={() => handleComplete(t.id)}>
                          完成
                        </button>
                      )}
                      {t.status === '异常' && (
                        <button className="btn btn-sm btn-warning">
                          处理
                        </button>
                      )}
                      {t.status === '已完成' && (
                        <button className="btn btn-sm btn-outline">
                          详情
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
