import React from 'react';
import ProgressBar from './ProgressBar';

const BoxCard = ({ box }) => {
  const getStatusText = () => {
    if (box.fillPercentage >= 80) return '已满';
    if (box.fillPercentage >= 50) return '容量过半';
    return '充足';
  };

  const getStatusColor = () => {
    if (box.fillPercentage >= 80) return '#e74c3c';
    if (box.fillPercentage >= 50) return '#f39c12';
    return '#27ae60';
  };

  return (
    <div
      style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '20px',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
        border: '1px solid #e8e8e8',
        transition: 'transform 0.2s, box-shadow 0.2s',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.15)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div
            style={{
              width: '32px',
              height: '32px',
              backgroundColor: '#27ae60',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontWeight: 'bold',
              fontSize: '14px',
            }}
          >
            {box.id}
          </div>
          <span style={{ fontSize: '14px', color: '#666' }}>回收箱</span>
        </div>
        <span
          style={{
            fontSize: '12px',
            padding: '4px 10px',
            borderRadius: '12px',
            backgroundColor: getStatusColor() + '20',
            color: getStatusColor(),
            fontWeight: '600',
          }}
        >
          {getStatusText()}
        </span>
      </div>

      <p
        style={{
          fontSize: '15px',
          color: '#333',
          lineHeight: '1.6',
          marginBottom: '16px',
          minHeight: '48px',
        }}
      >
        📍 {box.address}
      </p>

      <div style={{ marginBottom: '8px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
          <span style={{ fontSize: '13px', color: '#666' }}>满溢程度</span>
          <span
            style={{
              fontSize: '16px',
              fontWeight: 'bold',
              color: getStatusColor(),
            }}
          >
            {box.fillPercentage}%
          </span>
        </div>
        <ProgressBar percentage={box.fillPercentage} />
      </div>
    </div>
  );
};

export default BoxCard;
