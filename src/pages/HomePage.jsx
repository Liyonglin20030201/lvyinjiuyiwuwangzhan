import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { boxService } from '../services/api';
import BoxCard from '../components/BoxCard';

const HomePage = () => {
  const [boxes, setBoxes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchBoxes();
  }, []);

  const fetchBoxes = async () => {
    try {
      setLoading(true);
      const response = await boxService.getAll();
      setBoxes(response.data);
      setError('');
    } catch (err) {
      setError('获取回收箱数据失败，请确保json-server已启动');
      console.error('Error fetching boxes:', err);
    } finally {
      setLoading(false);
    }
  };

  const getStats = () => {
    const total = boxes.length;
    const full = boxes.filter((b) => b.fillPercentage >= 80).length;
    const available = boxes.filter((b) => b.fillPercentage < 50).length;
    return { total, full, available };
  };

  const stats = getStats();

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      <div
        style={{
          background: 'linear-gradient(135deg, #27ae60 0%, #2ecc71 50%, #1abc9c 100%)',
          padding: '60px 20px',
          color: 'white',
          textAlign: 'center',
        }}
      >
        <h1
          style={{
            fontSize: '36px',
            margin: '0 0 16px 0',
            fontWeight: '700',
          }}
        >
          🌱 绿茵旧衣物回收
        </h1>
        <p
          style={{
            fontSize: '18px',
            margin: '0 0 24px 0',
            opacity: 0.9,
          }}
        >
          让每一件旧衣物都找到新的归宿，为环保贡献一份力量
        </p>
        <Link
          to="/order"
          style={{
            display: 'inline-block',
            backgroundColor: 'white',
            color: '#27ae60',
            padding: '14px 36px',
            borderRadius: '30px',
            textDecoration: 'none',
            fontSize: '16px',
            fontWeight: '600',
            boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
            transition: 'transform 0.2s, box-shadow 0.2s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.25)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.2)';
          }}
        >
          📦 立即预约上门回收
        </Link>
      </div>

      <div
        style={{
          maxWidth: '1200px',
          margin: '-40px auto 40px',
          padding: '0 20px',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '16px',
            marginBottom: '40px',
          }}
        >
          <div
            style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              padding: '20px',
              textAlign: 'center',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
            }}
          >
            <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#27ae60', margin: '0 0 8px 0' }}>
              {stats.total}
            </p>
            <p style={{ fontSize: '14px', color: '#666', margin: 0 }}>回收箱总数</p>
          </div>
          <div
            style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              padding: '20px',
              textAlign: 'center',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
            }}
          >
            <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#e74c3c', margin: '0 0 8px 0' }}>
              {stats.full}
            </p>
            <p style={{ fontSize: '14px', color: '#666', margin: 0 }}>已满箱体</p>
          </div>
          <div
            style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              padding: '20px',
              textAlign: 'center',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
            }}
          >
            <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#27ae60', margin: '0 0 8px 0' }}>
              {stats.available}
            </p>
            <p style={{ fontSize: '14px', color: '#666', margin: 0 }}>容量充足</p>
          </div>
        </div>

        <div style={{ marginBottom: '24px' }}>
          <h2
            style={{
              fontSize: '24px',
              color: '#2c3e50',
              margin: '0 0 8px 0',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            🗺️ 回收箱分布地图
          </h2>
          <p style={{ fontSize: '14px', color: '#666', margin: 0 }}>
            查看附近的旧衣物回收箱位置及当前容量状态
          </p>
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
            <p>正在加载回收箱数据...</p>
          </div>
        ) : error ? (
          <div
            style={{
              backgroundColor: '#fef2f2',
              border: '1px solid #fecaca',
              borderRadius: '12px',
              padding: '24px',
              textAlign: 'center',
              color: '#dc2626',
            }}
          >
            <p style={{ margin: '0 0 16px 0', fontSize: '16px' }}>⚠️ {error}</p>
            <button
              onClick={fetchBoxes}
              style={{
                backgroundColor: '#27ae60',
                color: 'white',
                border: 'none',
                padding: '10px 24px',
                borderRadius: '8px',
                fontSize: '14px',
                cursor: 'pointer',
                fontWeight: '600',
              }}
            >
              重新加载
            </button>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: '20px',
            }}
          >
            {boxes.map((box) => (
              <BoxCard key={box.id} box={box} />
            ))}
          </div>
        )}
      </div>

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default HomePage;
