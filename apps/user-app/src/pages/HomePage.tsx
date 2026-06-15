import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserStore } from '../store/userStore';

const categories = [
  { icon: '👔', name: '衬衫', desc: '专业熨烫' },
  { icon: '🧥', name: '外套', desc: '干洗护理' },
  { icon: '👖', name: '裤装', desc: '精细洗涤' },
  { icon: '👗', name: '裙装', desc: '精致呵护' },
  { icon: '🛏️', name: '床品', desc: '深度清洁' },
  { icon: '🧣', name: '其他', desc: '更多服务' }
];

const services = [
  { icon: '🚚', title: '上门取送', desc: '准时送达' },
  { icon: '🏭', title: '专业工厂', desc: '标准化洗涤' },
  { icon: '✨', title: '品质保障', desc: '破损赔付' },
  { icon: '⚡', title: '加急服务', desc: '24小时取件' }
];

export default function HomePage() {
  const navigate = useNavigate();
  const user = useUserStore((s) => s.user);
  const membership = useUserStore((s) => s.membership);

  return (
    <div>
      <div className="card" style={{
        background: 'linear-gradient(135deg, #1890ff 0%, #096dd9 100%)',
        color: 'white',
        margin: -16,
        marginBottom: 16,
        borderRadius: 0,
        padding: '24px 16px 40px'
      }}>
        <div className="row-between">
          <div>
            <div style={{ fontSize: 18, fontWeight: 600 }}>欢迎回来 👋</div>
            <div style={{ fontSize: 13, opacity: 0.85, marginTop: 4 }}>
              {membership ? `${membership.level}会员 · 享${(membership.discountRate * 10).toFixed(1)}折优惠` : '立即开通会员享优惠'}
            </div>
          </div>
          <div
            style={{ fontSize: 24 }}
            onClick={() => navigate('/membership')}
          >
            👑
          </div>
        </div>

        <div
          className="card"
          style={{
            marginTop: 20,
            background: 'rgba(255,255,255,0.95)',
            color: '#262626'
          }}
          onClick={() => navigate('/order')}
        >
          <div className="row-between">
            <div>
              <div style={{ fontSize: 16, fontWeight: 600 }}>立即下单</div>
              <div style={{ fontSize: 13, color: '#8c8c8c', marginTop: 4 }}>
                预约上门取件时间，享受专业洗涤服务
              </div>
            </div>
            <button className="btn btn-primary" style={{ padding: '10px 20px' }}>
              去下单 →
            </button>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-title">洗衣服务</div>
        <div className="grid-2" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
          {categories.map((cat) => (
            <div
              key={cat.name}
              style={{
                textAlign: 'center',
                padding: 16,
                borderRadius: 8,
                cursor: 'pointer'
              }}
              onClick={() => navigate('/order')}
            >
              <div style={{ fontSize: 36, marginBottom: 8 }}>{cat.icon}</div>
              <div style={{ fontSize: 14, fontWeight: 500 }}>{cat.name}</div>
              <div style={{ fontSize: 11, color: '#8c8c8c', marginTop: 2 }}>{cat.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="card-title">服务保障</div>
        <div className="grid-2">
          {services.map((s) => (
            <div key={s.title} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <div style={{ fontSize: 28 }}>{s.icon}</div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 500 }}>{s.title}</div>
                <div style={{ fontSize: 12, color: '#8c8c8c', marginTop: 2 }}>{s.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="row-between" style={{ marginBottom: 12 }}>
          <div className="card-title" style={{ marginBottom: 0 }}>最近订单</div>
          <span
            className="text-primary-color text-sm"
            onClick={() => navigate('/orders')}
          >
            查看全部 →
          </span>
        </div>
        <div className="empty-state" style={{ padding: '20px' }}>
          <div style={{ fontSize: 12, color: '#8c8c8c' }}>暂无订单，快去下单吧~</div>
        </div>
      </div>
    </div>
  );
}
