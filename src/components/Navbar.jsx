import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const navItems = [
    { path: '/', label: '首页', icon: '🏠' },
    { path: '/order', label: '预约回收', icon: '📦' },
    { path: '/profile', label: '个人中心', icon: '👤' },
    { path: '/admin', label: '管理员', icon: '⚙️' },
  ];

  return (
    <nav
      style={{
        backgroundColor: 'white',
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          height: '64px',
        }}
      >
        <Link
          to="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            textDecoration: 'none',
          }}
        >
          <div
            style={{
              width: '40px',
              height: '40px',
              backgroundColor: '#27ae60',
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px',
            }}
          >
            🌱
          </div>
          <span
            style={{
              fontSize: '20px',
              fontWeight: 'bold',
              color: '#2c3e50',
            }}
          >
            绿茵回收
          </span>
        </Link>

        <div style={{ display: 'flex', gap: '8px' }}>
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              style={{
                padding: '10px 16px',
                borderRadius: '8px',
                textDecoration: 'none',
                color: isActive(item.path) ? '#27ae60' : '#666',
                backgroundColor: isActive(item.path) ? 'rgba(39, 174, 96, 0.1)' : 'transparent',
                fontWeight: isActive(item.path) ? '600' : '400',
                transition: 'all 0.2s',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
              onMouseEnter={(e) => {
                if (!isActive(item.path)) {
                  e.currentTarget.style.backgroundColor = 'rgba(39, 174, 96, 0.05)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive(item.path)) {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }
              }}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
