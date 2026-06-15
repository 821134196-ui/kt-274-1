import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { useUserStore } from '../store/userStore';
import { MembershipInfoResponse, MembershipLevel, CouponType } from '@laundry/common';

const LEVEL_NAMES: Record<MembershipLevel, string> = {
  [MembershipLevel.NORMAL]: '普通会员',
  [MembershipLevel.BRONZE]: '青铜会员',
  [MembershipLevel.SILVER]: '白银会员',
  [MembershipLevel.GOLD]: '黄金会员',
  [MembershipLevel.PLATINUM]: '铂金会员'
};

const RECHARGE_OPTIONS = [
  { amount: 100, bonus: 10 },
  { amount: 300, bonus: 50 },
  { amount: 500, bonus: 100 },
  { amount: 1000, bonus: 250 }
];

export default function MembershipPage() {
  const navigate = useNavigate();
  const setMembership = useUserStore(s => s.setMembership);
  const [membership, setMemberInfo] = useState<MembershipInfoResponse | null>(null);
  const [showRecharge, setShowRecharge] = useState(false);
  const [rechargeAmount, setRechargeAmount] = useState(100);
  const [loading, setLoading] = useState(false);

  const loadMembership = async () => {
    setLoading(true);
    try {
      const result: MembershipInfoResponse = await api.get('/membership/info');
      setMemberInfo(result);
      setMembership(result);
    } catch (e) {
      console.error(e);
      setMemberInfo({
        level: MembershipLevel.NORMAL,
        discountRate: 1,
        points: 0,
        storedValue: 0,
        timesCards: [],
        coupons: [
          { id: '1', name: '新用户首单优惠券', type: CouponType.FIRST_ORDER, fixedAmount: 10, expireDate: new Date(Date.now() + 30 * 86400000) }
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMembership();
  }, []);

  const handleRecharge = async () => {
    try {
      await api.post('/membership/recharge', { amount: rechargeAmount, method: 'membership' });
      alert(`充值成功！${rechargeAmount}元已到账`);
      setShowRecharge(false);
      loadMembership();
    } catch (e: any) {
      alert(e.message || '充值失败');
    }
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: 40 }}>加载中...</div>;
  }

  if (!membership) {
    return <div className="empty-state">加载失败</div>;
  }

  const nextLevelAmount = membership.level === MembershipLevel.PLATINUM
    ? null
    : (membership.level === MembershipLevel.NORMAL ? 500 : membership.level === MembershipLevel.BRONZE ? 2000 : membership.level === MembershipLevel.SILVER ? 5000 : 20000);

  return (
    <div>
      <div
        className="card"
        style={{
          margin: -16,
          marginBottom: 16,
          borderRadius: 0,
          padding: 0,
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white'
        }}
      >
        <div style={{ padding: '24px 16px' }}>
          <div className="row-between mb-16">
            <div>
              <div style={{ fontSize: 18, fontWeight: 700 }}>
                👑 {LEVEL_NAMES[membership.level]}
              </div>
              <div style={{ fontSize: 13, opacity: 0.85, marginTop: 4 }}>
                享 {(membership.discountRate * 10).toFixed(1)} 折优惠
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 13, opacity: 0.85 }}>积分</div>
              <div style={{ fontSize: 20, fontWeight: 700 }}>{membership.points}</div>
            </div>
          </div>

          {nextLevelAmount && (
            <div style={{ background: 'rgba(255,255,255,0.15)', padding: 10, borderRadius: 8 }}>
              <div className="row-between mb-4">
                <span style={{ fontSize: 12, opacity: 0.85 }}>距离下一等级</span>
                <span style={{ fontSize: 12 }}>还需消费 ¥{nextLevelAmount}</span>
              </div>
              <div style={{ height: 4, background: 'rgba(255,255,255,0.3)', borderRadius: 2 }}>
                <div
                  style={{
                    width: `${Math.min(100, (membership.points / (nextLevelAmount || 1)) * 100)}%`,
                    height: '100%',
                    background: 'white',
                    borderRadius: 2
                  }}
                />
              </div>
            </div>
          )}
        </div>

        <div
          style={{
            display: 'flex',
            background: 'rgba(255,255,255,0.1)',
            padding: '12px 0'
          }}
        >
          <div style={{ flex: 1, textAlign: 'center', borderRight: '1px solid rgba(255,255,255,0.1)' }}>
            <div style={{ fontSize: 12, opacity: 0.85 }}>余额</div>
            <div style={{ fontSize: 18, fontWeight: 700, marginTop: 4 }}>
              ¥{membership.storedValue.toFixed(2)}
            </div>
          </div>
          <div style={{ flex: 1, textAlign: 'center' }}>
            <div style={{ fontSize: 12, opacity: 0.85 }}>优惠券</div>
            <div style={{ fontSize: 18, fontWeight: 700, marginTop: 4 }}>
              {membership.coupons.length}张
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="row-between" onClick={() => setShowRecharge(true)}>
          <div className="card-title" style={{ marginBottom: 0 }}>余额充值</div>
          <span className="text-primary-color">去充值 →</span>
        </div>
      </div>

      <div className="card">
        <div className="card-title">我的优惠券</div>
        {membership.coupons.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 20, color: '#8c8c8c' }}>
            暂无可用优惠券
          </div>
        ) : (
          membership.coupons.map(c => (
            <div
              key={c.id}
              style={{
                display: 'flex',
                marginBottom: 12,
                borderRadius: 8,
                overflow: 'hidden',
                border: '1px solid #f0f0f0'
              }}
            >
              <div
                style={{
                  width: 90,
                  background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%)',
                  color: 'white',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 12
                }}
              >
                <div style={{ fontSize: 24, fontWeight: 700 }}>
                  {c.fixedAmount ? `¥${c.fixedAmount}` : `${(c.discountRate || 1) * 10}折`}
                </div>
                <div style={{ fontSize: 11, marginTop: 2 }}>
                  {c.minOrderAmount ? `满${c.minOrderAmount}可用` : '无门槛'}
                </div>
              </div>
              <div style={{ flex: 1, padding: 12, background: 'white' }}>
                <div style={{ fontWeight: 500 }}>{c.name}</div>
                <div className="text-sm text-secondary mt-4">
                  有效期至 {new Date(c.expireDate).toLocaleDateString()}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="card">
        <div className="card-title">我的次卡</div>
        {membership.timesCards.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 20, color: '#8c8c8c' }}>
            暂无次卡
          </div>
        ) : (
          membership.timesCards.map(tc => (
            <div key={tc.id} className="row-between" style={{ padding: '12px 0', borderBottom: '1px solid #f0f0f0' }}>
              <div>
                <div style={{ fontWeight: 500 }}>{tc.name}</div>
                <div className="text-sm text-secondary mt-4">
                  剩余 {tc.totalTimes - tc.usedTimes}/{tc.totalTimes} 次
                </div>
                <div className="text-sm text-secondary">
                  有效期至 {new Date(tc.expireDate).toLocaleDateString()}
                </div>
              </div>
              <button className="btn btn-outline" style={{ padding: '6px 12px', fontSize: 13 }}>
                使用
              </button>
            </div>
          ))
        )}
      </div>

      <div className="card">
        <div className="card-title">会员权益</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {[
            { icon: '💰', title: '专属折扣', desc: `${(membership.discountRate * 10).toFixed(1)}折优惠` },
            { icon: '🎁', title: '生日礼包', desc: '生日当月享好礼' },
            { icon: '⚡', title: '优先服务', desc: '加急服务优先处理' },
            { icon: '💎', title: '积分加倍', desc: '消费积分x2' }
          ].map(item => (
            <div key={item.title} style={{ display: 'flex', gap: 12 }}>
              <div style={{ fontSize: 28 }}>{item.icon}</div>
              <div>
                <div style={{ fontWeight: 500 }}>{item.title}</div>
                <div className="text-sm text-secondary">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showRecharge && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.5)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'flex-end'
          }}
          onClick={() => setShowRecharge(false)}
        >
          <div
            style={{
              width: '100%',
              maxWidth: 480,
              margin: '0 auto',
              background: 'white',
              borderRadius: '16px 16px 0 0',
              padding: 24
            }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ fontSize: 18, fontWeight: 600, textAlign: 'center', marginBottom: 20 }}>
              选择充值金额
            </div>
            <div className="grid-2">
              {RECHARGE_OPTIONS.map(opt => (
                <div
                  key={opt.amount}
                  style={{
                    padding: 16,
                    border: `2px solid ${rechargeAmount === opt.amount ? '#1890ff' : '#e8e8e8'}`,
                    borderRadius: 8,
                    textAlign: 'center',
                    cursor: 'pointer'
                  }}
                  onClick={() => setRechargeAmount(opt.amount)}
                >
                  <div style={{ fontSize: 20, fontWeight: 700 }}>¥{opt.amount}</div>
                  <div className="text-sm text-success mt-4">送¥{opt.bonus}</div>
                </div>
              ))}
            </div>
            <button className="btn btn-primary btn-block mt-16" onClick={handleRecharge}>
              立即充值
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
