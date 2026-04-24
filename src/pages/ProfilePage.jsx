import React, { useState, useEffect } from 'react';
import { orderService } from '../services/api';
import OrderCard from '../components/OrderCard';

const ProfilePage = () => {
  const [userId, setUserId] = useState('user123');
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeFilter, setActiveFilter] = useState('全部');

  const filterOptions = ['全部', '待取件', '已取件', '已完成'];

  const fetchOrders = async () => {
    if (!userId.trim()) {
      setError('请输入用户ID');
      return;
    }

    try {
      setLoading(true);
      setError('');
      const response = await orderService.getByUserId(userId);
      setOrders(response.data);
    } catch (err) {
      console.error('Error fetching orders:', err);
      setError('获取预约记录失败，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const filteredOrders = activeFilter === '全部'
    ? orders
    : orders.filter((order) => order.status === activeFilter);

  const getFilterCount = (filter) => {
    if (filter === '全部') return orders.length;
    return orders.filter((o) => o.status === filter).length;
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8f9fa', padding: '40px 20px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div
            style={{
              width: '80px',
              height: '80px',
              backgroundColor: '#27ae60',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '36px',
              margin: '0 auto 16px',
            }}
          >
            👤
          </div>
          <h1 style={{ fontSize: '28px', color: '#2c3e50', margin: '0 0 8px 0' }}>
            个人中心
          </h1>
          <p style={{ fontSize: '14px', color: '#666', margin: 0 }}>
            查看您的旧衣物回收预约记录
          </p>
        </div>

        <div
          style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '24px',
            marginBottom: '24px',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
          }}
        >
          <label
            style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '600',
              color: '#333',
              marginBottom: '12px',
            }}
          >
            🔍 查询用户预约记录
          </label>
          <div style={{ display: 'flex', gap: '12px' }}>
            <input
              type="text"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              placeholder="请输入用户ID"
              style={{
                flex: 1,
                padding: '12px 16px',
                fontSize: '15px',
                border: '1px solid #ddd',
                borderRadius: '8px',
                outline: 'none',
                transition: 'border-color 0.2s, box-shadow 0.2s',
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#27ae60';
                e.target.style.boxShadow = '0 0 0 3px rgba(39, 174, 96, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#ddd';
                e.target.style.boxShadow = 'none';
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  fetchOrders();
                }
              }}
            />
            <button
              onClick={fetchOrders}
              disabled={loading}
              style={{
                padding: '12px 24px',
                fontSize: '14px',
                fontWeight: '600',
                color: 'white',
                backgroundColor: '#27ae60',
                border: 'none',
                borderRadius: '8px',
                cursor: loading ? 'not-allowed' : 'pointer',
                opacity: loading ? 0.7 : 1,
                transition: 'background-color 0.2s',
              }}
              onMouseEnter={(e) => {
                if (!loading) {
                  e.target.style.backgroundColor = '#219150';
                }
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = '#27ae60';
              }}
            >
              {loading ? '查询中...' : '查询'}
            </button>
          </div>
          <p style={{ fontSize: '12px', color: '#999', marginTop: '8px', marginBottom: 0 }}>
            💡 提示：示例用户ID为 user123 或 user456
          </p>
        </div>

        {error && (
          <div
            style={{
              backgroundColor: '#fef2f2',
              border: '1px solid #fecaca',
              borderRadius: '12px',
              padding: '16px 24px',
              marginBottom: '24px',
              color: '#dc2626',
              fontSize: '14px',
            }}
          >
            ⚠️ {error}
          </div>
        )}

        <div
          style={{
            display: 'flex',
            gap: '8px',
            marginBottom: '20px',
            overflowX: 'auto',
            paddingBottom: '8px',
          }}
        >
          {filterOptions.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              style={{
                padding: '10px 20px',
                fontSize: '14px',
                fontWeight: activeFilter === filter ? '600' : '400',
                color: activeFilter === filter ? 'white' : '#666',
                backgroundColor: activeFilter === filter ? '#27ae60' : 'white',
                border: activeFilter === filter ? 'none' : '1px solid #ddd',
                borderRadius: '20px',
                cursor: 'pointer',
                transition: 'all 0.2s',
                whiteSpace: 'nowrap',
              }}
            >
              {filter}
              <span
                style={{
                  marginLeft: '6px',
                  padding: '2px 8px',
                  fontSize: '12px',
                  borderRadius: '10px',
                  backgroundColor: activeFilter === filter ? 'rgba(255,255,255,0.2)' : '#f0f0f0',
                }}
              >
                {getFilterCount(filter)}
              </span>
            </button>
          ))}
        </div>

        {loading ? (
          <div
            style={{
              textAlign: 'center',
              padding: '60px 20px',
              color: '#666',
            }}
          >
            <div
              style={{
                width: '40px',
                height: '40px',
                border: '3px solid #e0e0e0',
                borderTopColor: '#27ae60',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite',
                margin: '0 auto 16px',
              }}
            />
            <p>正在加载预约记录...</p>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: '60px 20px',
              backgroundColor: 'white',
              borderRadius: '12px',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
            }}
          >
            <div style={{ fontSize: '64px', marginBottom: '16px' }}>📭</div>
            <p style={{ fontSize: '16px', color: '#666', margin: '0 0 8px 0' }}>
              暂无{activeFilter === '全部' ? '' : activeFilter}预约记录
            </p>
            <p style={{ fontSize: '13px', color: '#999', margin: 0 }}>
              {activeFilter === '全部' ? '尝试使用不同的用户ID查询' : '切换其他状态查看'}
            </p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {filteredOrders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        )}

        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    </div>
  );
};

export default ProfilePage;
