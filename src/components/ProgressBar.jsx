import React from 'react';

const ProgressBar = ({ percentage, size = 'normal' }) => {
  const getColor = () => {
    if (percentage >= 80) return '#e74c3c';
    if (percentage >= 50) return '#f39c12';
    return '#27ae60';
  };

  const height = size === 'small' ? '8px' : '16px';

  return (
    <div style={{ width: '100%' }}>
      <div
        style={{
          width: '100%',
          height,
          backgroundColor: '#e0e0e0',
          borderRadius: height,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${Math.min(100, Math.max(0, percentage))}%`,
            height: '100%',
            backgroundColor: getColor(),
            borderRadius: height,
            transition: 'width 0.3s ease',
          }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
