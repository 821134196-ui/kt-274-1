import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useStoreState } from '../store/storeState';

const MENU_ITEMS = [
  { key: '/', label: '工作台', icon: '📊' },
  { key: '/sorting', label: '分拣作业', icon: '📦' },
  { key: '/garments', label: '衣物追踪', icon: '👕' },
  { key: '/tasks', label: '当日任务', icon: '✅' },
  { key: '/reconciliation', label: '对账中心', icon: '💰' }
];

export default function Layout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { storeName, logout } = useStoreState();

  const isActive = (key: string) => {
    if (key === '/') return location.pathname === '/';
    return location.pathname.startsWith(key);
  };

  const currentTitle = MENU_ITEMS.find(item => isActive(item.key))?.label || '工作台';

  return (
    <div className="layout">
      <div className="sidebar">
        <div className="sidebar-logo">
          🧺 洁净到家
          <div style={{ fontSize: 12, fontWeight: 400, opacity: 0.7, marginTop: 4 }}>
            门店作业系统
          </div>
        </div>
        <div className="sidebar-menu">
          {MENU_ITEMS.map(item => (
            <div
              key={item.key}
              className={`sidebar-item ${isActive(item.key) ? 'active' : ''}`}
              onClick={() => navigate(item.key)}
            >
              <span style={{ fontSize: 18 }}>{item.icon}</span>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="main">
        <div className="header">
          <div className="header-title">{currentTitle}</div>
          <div className="header-user">
            <span style={{ fontSize: 13, color: '#595959' }}>
              🏪 {storeName || '浦东陆家嘴门店'}
            </span>
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: '50%',
                background: '#722ed1',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 14
              }}
              onClick={() => {
                if (confirm('确定要退出登录吗？')) {
                  logout();
                  navigate('/login', { replace: true });
                }
              }}
            >
              管
            </div>
          </div>
        </div>

        <div className="content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
