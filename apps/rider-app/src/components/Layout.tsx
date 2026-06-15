import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';

const tabs = [
  { key: '/', label: '首页', icon: '🏠' },
  { key: '/tasks', label: '任务', icon: '📋' },
  { key: '/profile', label: '我的', icon: '👤' }
];

export default function Layout() {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (key: string) => {
    if (key === '/') return location.pathname === '/';
    return location.pathname.startsWith(key);
  };

  return (
    <div className="page">
      <div className="page-content">
        <Outlet />
      </div>
      <div className="tab-bar">
        {tabs.map((tab) => (
          <div
            key={tab.key}
            className={`tab-item ${isActive(tab.key) ? 'active' : ''}`}
            onClick={() => navigate(tab.key)}
          >
            <div className="tab-icon">{tab.icon}</div>
            <div>{tab.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
