import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function DashboardPage() {
  const navigate = useNavigate();

  const stats = [
    { label: '今日总任务', value: 156, change: '+12%', color: 'primary' },
    { label: '已完成', value: 128, change: '+8%', color: 'success' },
    { label: '待处理', value: 28, change: '-5%', color: 'warning' },
    { label: '今日营收', value: '¥8,650', change: '+15%', color: 'primary' }
  ];

  const recentOrders = [
    { id: 'LY202406150001', type: '取件', customer: '张三', garments: 5, status: '待分拣', time: '14:30', amount: 158 },
    { id: 'LY202406150002', type: '送件', customer: '李四', garments: 3, status: '待配送', time: '15:00', amount: 89 },
    { id: 'LY202406150003', type: '取件', customer: '王五', garments: 8, status: '分拣中', time: '15:30', amount: 268 },
    { id: 'LY202406150004', type: '送件', customer: '赵六', garments: 2, status: '已完成', time: '16:00', amount: 56 },
    { id: 'LY202406150005', type: '取件', customer: '钱七', garments: 4, status: '异常', time: '16:30', amount: 120 }
  ];

  const garmentStatus = [
    { status: '待分拣', count: 45, color: '#faad14' },
    { status: '分拣中', count: 23, color: '#1890ff' },
    { status: '待送件', count: 67, color: '#722ed1' },
    { status: '配送中', count: 18, color: '#52c41a' },
    { status: '异常', count: 3, color: '#ff4d4f' }
  ];

  return (
    <div>
      <div className="stat-cards">
        {stats.map((s, i) => (
          <div key={s.label} className="stat-card">
            <div className="stat-label">{s.label}</div>
            <div className={`stat-value ${s.color !== 'primary' ? s.color : ''}`}>{s.value}</div>
            <div className="stat-change">
              {s.change} 较昨日
            </div>
          </div>
        ))}
      </div>

      <div className="grid-3">
        <div className="card" style={{ gridColumn: 'span 2' }}>
          <div className="row-between mb-16">
            <div className="card-title" style={{ marginBottom: 0 }}>今日订单</div>
            <span
              className="text-primary-color text-sm"
              onClick={() => navigate('/tasks')}
            >
              查看全部 →
            </span>
          </div>
          <table className="table">
            <thead>
              <tr>
                <th>订单号</th>
                <th>类型</th>
                <th>客户</th>
                <th>件数</th>
                <th>金额</th>
                <th>状态</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map(o => (
                <tr key={o.id}>
                  <td className="font-medium">{o.id}</td>
                  <td>
                    <span className={`tag ${o.type === '取件' ? 'tag-info' : 'tag-primary'}`}>
                      {o.type}
                    </span>
                  </td>
                  <td>{o.customer}</td>
                  <td>{o.garments}件</td>
                  <td className="text-primary-color font-medium">¥{o.amount}</td>
                  <td>
                    <span className={`tag ${
                      o.status === '已完成' ? 'tag-success' :
                      o.status === '异常' ? 'tag-danger' :
                      o.status === '分拣中' ? 'tag-primary' : 'tag-warning'
                    }`}>
                      {o.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline"
                      onClick={() => navigate('/tasks')}
                    >
                      详情
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card">
          <div className="card-title">衣物状态分布</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {garmentStatus.map(g => (
              <div key={g.status}>
                <div className="row-between mb-4">
                  <span className="text-base">{g.status}</span>
                  <span className="font-semibold" style={{ color: g.color }}>
                    {g.count} 件
                  </span>
                </div>
                <div style={{
                  height: 8,
                  background: '#f0f0f0',
                  borderRadius: 4,
                  overflow: 'hidden'
                }}>
                  <div style={{
                    width: `${(g.count / 156) * 100}%`,
                    height: '100%',
                    background: g.color,
                    borderRadius: 4,
                    transition: 'width 0.3s'
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-title">快捷操作</div>
        <div className="grid-4">
          {[
            { icon: '📦', label: '开始分拣', desc: '衣物分拣作业', path: '/sorting', color: '#722ed1' },
            { icon: '👕', label: '衣物追踪', desc: '查询衣物位置', path: '/garments', color: '#1890ff' },
            { icon: '✅', label: '今日任务', desc: '任务清单管理', path: '/tasks', color: '#52c41a' },
            { icon: '💰', label: '对账中心', desc: '营收数据统计', path: '/reconciliation', color: '#faad14' }
          ].map(item => (
            <div
              key={item.label}
              style={{
                padding: 20,
                border: '1px solid #f0f0f0',
                borderRadius: 8,
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
              onClick={() => navigate(item.path)}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = item.color;
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#f0f0f0';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                background: `${item.color}15`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 24,
                marginBottom: 12
              }}>
                {item.icon}
              </div>
              <div className="font-semibold text-base">{item.label}</div>
              <div className="text-sm text-secondary mt-4">{item.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
