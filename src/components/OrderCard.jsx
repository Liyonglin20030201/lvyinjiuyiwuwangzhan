import React from 'react';
import { formatDateTime } from '../services/api';

const OrderCard = ({ order, onStatusChange, isAdmin = false }) => {
  const getStatusColor = () => {
    switch (order.status) {
      case '待取件': return '#f39c12';
      case '已取件': return '#3498db';
      case '已完成': return '#27ae60';
      default: return '#95a5a6';
    }
  };

  const getStatusBgColor = () => {
    switch (order.status) {
      case '待取件': return 'rgba(243, 156, 18, 0.1)';
      case '已取件': return 'rgba(52, 152, 219, 0.1)';
      case '已完成': return 'rgba(39, 174, 96, 0.1)';
      default: return 'rgba(149, 165, 166, 0.1)';
    }
  };

  const statusOptions = ['待取件', '已取件', '已完成'];

  return (
    <div
      style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '20px',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
        border: '1px solid #e8e8e8',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
        <div>
          <p style={{ fontSize: '12px', color: '#999', margin: '0 0 4px 0' }}>预约单号</p>
          <p style={{ fontSize: '16px', fontWeight: 'bold', color: '#2c3e50', margin: 0 }}>
            {order.orderNo}
          </p>
        </div>
        {!isAdmin ? (
          <span
            style={{
              fontSize: '13px',
              padding: '6px 14px',
              borderRadius: '16px',
              backgroundColor: getStatusBgColor(),
              color: getStatusColor(),
              fontWeight: '600',
            }}
          >
            {order.status}
          </span>
        ) : (
          <select
            value={order.status}
            onChange={(e) => onStatusChange && onStatusChange(order.id, e.target.value)}
            style={{
              padding: '6px 12px',
              borderRadius: '8px',
              border: '1px solid #ddd',
              backgroundColor: getStatusBgColor(),
              color: getStatusColor(),
              fontSize: '13px',
              fontWeight: '600',
              cursor: 'pointer',
              outline: 'none',
            }}
          >
            {statusOptions.map((status) => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
        )}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
          gap: '12px',
        }}
      >
        <div>
          <p style={{ fontSize: '12px', color: '#999', margin: '0 0 4px 0' }}>衣物重量</p>
          <p style={{ fontSize: '15px', color: '#333', margin: 0, fontWeight: '500' }}>
            ⚖️ {order.weight} 公斤
          </p>
        </div>
        <div>
          <p style={{ fontSize: '12px', color: '#999', margin: '0 0 4px 0' }}>衣物袋数</p>
          <p style={{ fontSize: '15px', color: '#333', margin: 0, fontWeight: '500' }}>
            🛍️ {order.bags} 袋
          </p>
        </div>
        <div>
          <p style={{ fontSize: '12px', color: '#999', margin: '0 0 4px 0' }}>上门时间</p>
          <p style={{ fontSize: '15px', color: '#333', margin: 0, fontWeight: '500' }}>
            🕐 {order.pickupTime}
          </p>
        </div>
        <div>
          <p style={{ fontSize: '12px', color: '#999', margin: '0 0 4px 0' }}>状态更新时间</p>
          <p style={{ fontSize: '13px', color: '#666', margin: 0, fontWeight: '500' }}>
            📅 {formatDateTime(order.statusUpdatedAt)}
          </p>
        </div>
        {isAdmin && (
          <>
            <div>
              <p style={{ fontSize: '12px', color: '#999', margin: '0 0 4px 0' }}>用户ID</p>
              <p style={{ fontSize: '15px', color: '#333', margin: 0, fontWeight: '500' }}>
                👤 {order.userId}
              </p>
            </div>
            <div>
              <p style={{ fontSize: '12px', color: '#999', margin: '0 0 4px 0' }}>关联回收箱</p>
              <p style={{ fontSize: '15px', color: '#333', margin: 0, fontWeight: '500' }}>
                🗑️ #{order.boxId || '-'}
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default OrderCard;
