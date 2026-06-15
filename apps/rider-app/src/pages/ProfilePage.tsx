import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useRiderStore } from '../store/riderStore';

export default function ProfilePage() {
  const navigate = useNavigate();
  const { riderId, logout, isOnDuty, setOnDuty } = useRiderStore();

  const stats = [
    { label: '今日接单', value: 12 },
    { label: '本周接单', value: 68 },
    { label: '累计收入', value: '¥3,280' },
    { label: '服务评分', value: '4.9' }
  ];

  const menuItems = [
    { icon: '📋', label: '任务历史', desc: '查看所有完成的任务' },
    { icon: '💰', label: '收入明细', desc: '查看收入和提现记录' },
    { icon: '🎯', label: '服务评分', desc: '4.9分 · 超越98%骑手' },
    { icon: '🏆', label: '等级特权', desc: '黄金骑手 · 享优先派单' },
    { icon: '📞', label: '联系客服', desc: '7x24小时在线服务' },
    { icon: '⚙️', label: '设置', desc: '' }
  ];

  return (
    <div>
      <div
        className="card"
        style={{
          margin: -16,
          marginBottom: 16,
          borderRadius: 0,
          padding: '24px 16px',
          background: 'linear-gradient(135deg, #52c41a 0%, #389e0d 100%)',
          color: 'white'
        }}
      >
        <div className="row-between">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 28
              }}
            >
              🛵
            </div>
            <div>
              <div style={{ fontSize: 18, fontWeight: 600 }}>骑手小王</div>
              <div style={{ fontSize: 13, opacity: 0.85, marginTop: 2 }}>
                工号：R2024001 · 黄金骑手
              </div>
            </div>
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

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }}>
          {stats.map((s, i) => (
            <div
              key={s.label}
              style={{
                padding: '16px 8px',
                textAlign: 'center',
                borderRight: i < stats.length - 1 ? '1px solid #f0f0f0' : 'none'
              }}
            >
              <div style={{ fontSize: 18, fontWeight: 700, color: '#52c41a' }}>{s.value}</div>
              <div style={{ fontSize: 12, color: '#8c8c8c', marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="card" style={{ padding: 0 }}>
        {menuItems.map((item, i) => (
          <div
            key={item.label}
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '14px 16px',
              borderBottom: i < menuItems.length - 1 ? '1px solid #f0f0f0' : 'none',
              cursor: 'pointer'
            }}
          >
            <span style={{ fontSize: 22, marginRight: 12 }}>{item.icon}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 15, fontWeight: 500 }}>{item.label}</div>
              {item.desc && (
                <div style={{ fontSize: 12, color: '#8c8c8c', marginTop: 2 }}>{item.desc}</div>
              )}
            </div>
            <span style={{ color: '#bfbfbf' }}>›</span>
          </div>
        ))}
      </div>

      <button
        className="btn btn-outline btn-block"
        style={{ color: '#ff4d4f', borderColor: '#ff4d4f' }}
        onClick={() => {
          if (confirm('确定要退出登录吗？')) {
            logout();
            navigate('/login', { replace: true });
          }
        }}
      >
        退出登录
      </button>
    </div>
  );
}
