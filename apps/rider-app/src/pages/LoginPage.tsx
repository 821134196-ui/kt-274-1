import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { useRiderStore } from '../store/riderStore';
import { UserRole } from '@laundry/common';

export default function LoginPage() {
  const navigate = useNavigate();
  const login = useRiderStore((s) => s.login);
  const [phone, setPhone] = useState('13900139000');
  const [code, setCode] = useState('123456');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    if (!phone || !code) {
      setError('请填写完整信息');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const result: any = await api.post('/auth/login', { phone, code, role: UserRole.RIDER });
      login(result.token, result.userId);
      navigate('/', { replace: true });
    } catch (e: any) {
      setError(e.message || '登录失败');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="page-content" style={{ padding: '40px 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <div style={{ fontSize: 64, marginBottom: 16 }}>🛵</div>
          <h1 style={{ fontSize: 24, fontWeight: 700, color: '#52c41a' }}>骑手工作台</h1>
          <p style={{ color: '#8c8c8c', marginTop: 8 }}>洁净到家 · 专业配送</p>
        </div>

        <div className="card">
          <h2 className="card-title">骑手登录</h2>
          <div className="form-item">
            <label className="form-label">手机号</label>
            <input
              className="form-input"
              type="tel"
              placeholder="请输入手机号"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              maxLength={11}
            />
          </div>
          <div className="form-item">
            <label className="form-label">验证码</label>
            <div style={{ display: 'flex', gap: 12 }}>
              <input
                className="form-input"
                style={{ flex: 1 }}
                placeholder="请输入验证码"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                maxLength={6}
              />
              <button className="btn btn-outline" disabled>获取验证码</button>
            </div>
          </div>
          {error && <div style={{ color: '#ff4d4f', fontSize: 14, marginBottom: 12 }}>{error}</div>}
          <button className="btn btn-primary btn-block" onClick={handleLogin} disabled={loading}>
            {loading ? '登录中...' : '登 录'}
          </button>
        </div>

        <div style={{ textAlign: 'center', marginTop: 24, fontSize: 13, color: '#8c8c8c' }}>
          <div>测试骑手账号：13900139000</div>
          <div>验证码：123456</div>
        </div>
      </div>
    </div>
  );
}
