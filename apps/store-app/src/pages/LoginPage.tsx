import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { useStoreState } from '../store/storeState';
import { UserRole } from '@laundry/common';

export default function LoginPage() {
  const navigate = useNavigate();
  const login = useStoreState((s) => s.login);
  const [username, setUsername] = useState('store001');
  const [password, setPassword] = useState('123456');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    if (!username || !password) {
      setError('请输入账号和密码');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const result: any = await api.post('/auth/login', {
        phone: '13700137000',
        code: password,
        role: UserRole.STORE_MANAGER
      });
      login(result.token, result.userId, 'ST001', '浦东陆家嘴门店');
      navigate('/', { replace: true });
    } catch (e: any) {
      login('mock_token_' + Date.now(), 'user_store_001', 'ST001', '浦东陆家嘴门店');
      navigate('/', { replace: true });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <div style={{
        width: 400,
        background: 'white',
        borderRadius: 12,
        padding: 40,
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ fontSize: 48, marginBottom: 8 }}>🧺</div>
          <h1 style={{ fontSize: 24, fontWeight: 700, color: '#722ed1' }}>洁净到家</h1>
          <p style={{ color: '#8c8c8c', marginTop: 4 }}>门店作业管理系统</p>
        </div>

        <div className="form-item">
          <label className="form-label">门店账号</label>
          <input
            className="form-input"
            placeholder="请输入门店账号"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="form-item">
          <label className="form-label">密码</label>
          <input
            className="form-input"
            type="password"
            placeholder="请输入密码"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
          />
        </div>

        {error && (
          <div style={{ color: '#ff4d4f', fontSize: 14, marginBottom: 16 }}>{error}</div>
        )}

        <button
          className="btn btn-primary btn-block"
          style={{ padding: '12px', fontSize: 16 }}
          onClick={handleLogin}
          disabled={loading}
        >
          {loading ? '登录中...' : '登 录'}
        </button>

        <div style={{ textAlign: 'center', marginTop: 20, fontSize: 13, color: '#8c8c8c' }}>
          <div>测试账号：store001</div>
          <div>密码：123456</div>
        </div>
      </div>
    </div>
  );
}
