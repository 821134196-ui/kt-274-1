import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useRiderStore } from '../store/riderStore';

export default function HomePage() {
  const navigate = useNavigate();
  const { isOnDuty, setOnDuty } = useRiderStore();
  const [stats] = useState({
    todayTasks: 12,
    completedTasks: 8,
    earning: 168.5,
    rating: 4.9
  });

  return (
    <div>
      <div
        className="card"
        style={{
          margin: -16,
          marginBottom: 16,
          borderRadius: 0,
          padding: 0,
          background: 'linear-gradient(135deg, #52c41a 0%, #389e0d 100%)',
          color: 'white'
        }}
      >
        <div style={{ padding: '20px 16px' }}>
          <div className="row-between">
            <div>
              <div style={{ fontSize: 16, fontWeight: 600 }}>骑手小王</div>
              <div style={{ fontSize: 13, opacity: 0.85, marginTop: 4 }}>工号：R2024001</div>
            </div>
            <div
              style={{
                padding: '6px 16px',
                borderRadius: 20,
                background: isOnDuty ? 'rgba(255,255,255,0.25)' : 'rgba(0,0,0,0.2)',
                cursor: 'pointer',
                fontSize: 14,
                fontWeight: 500
              }}
              onClick={() => setOnDuty(!isOnDuty)}
            >
              {isOnDuty ? '🟢 接单中' : '🔴 休息中'}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', background: 'rgba(255,255,255,0.1)', padding: '12px 0' }}>
          <div style={{ flex: 1, textAlign: 'center', borderRight: '1px solid rgba(255,255,255,0.15)' }}>
            <div style={{ fontSize: 12, opacity: 0.85 }}>今日任务</div>
            <div style={{ fontSize: 20, fontWeight: 700, marginTop: 4 }}>{stats.todayTasks}</div>
          </div>
          <div style={{ flex: 1, textAlign: 'center', borderRight: '1px solid rgba(255,255,255,0.15)' }}>
            <div style={{ fontSize: 12, opacity: 0.85 }}>已完成</div>
            <div style={{ fontSize: 20, fontWeight: 700, marginTop: 4 }}>{stats.completedTasks}</div>
          </div>
          <div style={{ flex: 1, textAlign: 'center' }}>
            <div style={{ fontSize: 12, opacity: 0.85 }}>今日收入</div>
            <div style={{ fontSize: 20, fontWeight: 700, marginTop: 4 }}>¥{stats.earning}</div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-title">快捷操作</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {[
            { icon: '📦', label: '待取件', count: 3, color: '#1890ff' },
            { icon: '🏠', label: '待送达', count: 5, color: '#52c41a' },
            { icon: '📋', label: '任务列表', count: '', color: '#faad14' }
          ].map(item => (
            <div
              key={item.label}
              style={{ textAlign: 'center', cursor: 'pointer' }}
              onClick={() => navigate('/tasks')}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 12,
                  background: `${item.color}15`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 28,
                  margin: '0 auto'
                }}
              >
                {item.icon}
              </div>
              <div style={{ fontSize: 14, marginTop: 8 }}>{item.label}</div>
              {item.count !== '' && (
                <div style={{ fontSize: 12, color: item.color, fontWeight: 600 }}>{item.count}单</div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="row-between" style={{ marginBottom: 12 }}>
          <div className="card-title" style={{ marginBottom: 0 }}>新任务抢单</div>
          <span className="text-primary-color text-sm" onClick={() => navigate('/tasks')}>
            查看全部 →
          </span>
        </div>

        {[1, 2].map(i => (
          <div
            key={i}
            className="card task-card"
            style={{ background: '#fafafa', marginBottom: 8, padding: 12 }}
            onClick={() => navigate(`/tasks/new-${i}`)}
          >
            <div className="row-between mb-8">
              <span className="tag tag-primary">{i === 1 ? '取件任务' : '送件任务'}</span>
              <span className="text-primary-color font-medium">¥{8 + i * 2}</span>
            </div>
            <div className="text-sm text-secondary mb-4">
              📍 {i === 1 ? '浦东新区陆家嘴环路1000号' : '静安区南京西路1688号'}
            </div>
            <div className="text-sm text-secondary">
              ⏰ 预约时段：14:00-16:00
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-title">当前进行中的任务</div>
        <div
          className="card task-card type-delivery"
          style={{ background: '#fafafa', padding: 12 }}
          onClick={() => navigate('/tasks/current-1')}
        >
          <div className="row-between mb-8">
            <span className="tag tag-primary">送件任务 · 进行中</span>
            <span className="text-primary-color font-medium">¥12</span>
          </div>
          <div className="text-sm mb-4">
            <strong>收货人：</strong>张三 138****8000
          </div>
          <div className="text-sm text-secondary mb-4">
            📍 徐汇区虹桥路1号港汇广场
          </div>
          <div className="text-sm text-secondary">
            📦 订单号：LY202406150001 · 5件衣物
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
            <button className="btn btn-outline" style={{ flex: 1, padding: '8px 12px', fontSize: 14 }}>
              导航
            </button>
            <button className="btn btn-primary" style={{ flex: 1, padding: '8px 12px', fontSize: 14 }}>
              确认送达
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
