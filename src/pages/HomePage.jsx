import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { boxService } from '../services/api';
import BoxCard from '../components/BoxCard';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const createCustomIcon = (fillPercentage) => {
  const getColor = () => {
    if (fillPercentage >= 80) return '#e74c3c';
    if (fillPercentage >= 50) return '#f39c12';
    return '#27ae60';
  };

  const color = getColor();
  
  return L.divIcon({
    html: `
      <div style="
        width: 36px;
        height: 36px;
        background-color: ${color};
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-weight: bold;
        font-size: 12px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        border: 3px solid white;
      ">
        🗑️
      </div>
    `,
    className: 'custom-marker',
    iconSize: [36, 36],
    iconAnchor: [18, 18],
  });
};

const HomePage = () => {
  const [boxes, setBoxes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedBox, setSelectedBox] = useState(null);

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

  const getMapCenter = () => {
    if (boxes.length === 0) return [39.9042, 116.4074];
    const avgLat = boxes.reduce((sum, b) => sum + (b.lat || 39.9042), 0) / boxes.length;
    const avgLng = boxes.reduce((sum, b) => sum + (b.lng || 116.4074), 0) / boxes.length;
    return [avgLat, avgLng];
  };

  const stats = getStats();
  const mapCenter = getMapCenter();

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
            marginBottom: '32px',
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
            <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#27ae60', margin: '0 0 4px 0' }}>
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
            <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#e74c3c', margin: '0 0 4px 0' }}>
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
            <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#27ae60', margin: '0 0 4px 0' }}>
              {stats.available}
            </p>
            <p style={{ fontSize: '14px', color: '#666', margin: 0 }}>容量充足</p>
          </div>
        </div>

        <div style={{ marginBottom: '20px' }}>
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
            点击地图标记查看回收箱详情，不同颜色代表不同满溢程度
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
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '24px' }}>
            <div
              style={{
                height: '500px',
                borderRadius: '12px',
                overflow: 'hidden',
                boxShadow: '0 2px 12px rgba(0, 0, 0, 0.1)',
                border: '1px solid #e8e8e8',
              }}
            >
              <MapContainer
                center={mapCenter}
                zoom={10}
                style={{ height: '100%', width: '100%' }}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {boxes.map((box) => (
                  box.lat && box.lng ? (
                    <Marker
                      key={box.id}
                      position={[box.lat, box.lng]}
                      icon={createCustomIcon(box.fillPercentage)}
                      eventHandlers={{
                        click: () => {
                          setSelectedBox(box);
                        },
                      }}
                    >
                      <Popup>
                        <div style={{ minWidth: '200px' }}>
                          <h4 style={{ margin: '0 0 8px 0', color: '#2c3e50' }}>
                            🗑️ 回收箱 #{box.id}
                          </h4>
                          <p style={{ margin: '0 0 8px 0', fontSize: '13px', color: '#666' }}>
                            📍 {box.address}
                          </p>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ fontSize: '13px', color: '#666' }}>满溢度:</span>
                            <span
                              style={{
                                fontWeight: 'bold',
                                color: box.fillPercentage >= 80 ? '#e74c3c' : box.fillPercentage >= 50 ? '#f39c12' : '#27ae60',
                              }}
                            >
                              {box.fillPercentage}%
                            </span>
                          </div>
                        </div>
                      </Popup>
                    </Marker>
                  ) : null
                ))}
              </MapContainer>
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '16px',
                justifyContent: 'center',
                padding: '12px',
                backgroundColor: 'white',
                borderRadius: '12px',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div
                  style={{
                    width: '16px',
                    height: '16px',
                    backgroundColor: '#27ae60',
                    borderRadius: '50%',
                  }}
                />
                <span style={{ fontSize: '13px', color: '#666' }}>充足 (0-49%)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div
                  style={{
                    width: '16px',
                    height: '16px',
                    backgroundColor: '#f39c12',
                    borderRadius: '50%',
                  }}
                />
                <span style={{ fontSize: '13px', color: '#666' }}>容量过半 (50-79%)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div
                  style={{
                    width: '16px',
                    height: '16px',
                    backgroundColor: '#e74c3c',
                    borderRadius: '50%',
                  }}
                />
                <span style={{ fontSize: '13px', color: '#666' }}>已满 (80-100%)</span>
              </div>
            </div>

            {selectedBox && (
              <div style={{ marginTop: '8px' }}>
                <h3
                  style={{
                    fontSize: '18px',
                    color: '#2c3e50',
                    margin: '0 0 16px 0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span>📌 选中的回收箱详情</span>
                  <button
                    onClick={() => setSelectedBox(null)}
                    style={{
                      fontSize: '13px',
                      color: '#999',
                      backgroundColor: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                    }}
                  >
                    ✕ 关闭
                  </button>
                </h3>
                <BoxCard box={selectedBox} />
              </div>
            )}

            <div style={{ marginTop: '16px' }}>
              <h3
                style={{
                  fontSize: '18px',
                  color: '#2c3e50',
                  margin: '0 0 16px 0',
                }}
              >
                📋 全部回收箱列表
              </h3>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                  gap: '16px',
                }}
              >
                {boxes.map((box) => (
                  <div
                    key={box.id}
                    onClick={() => setSelectedBox(box)}
                    style={{
                      cursor: 'pointer',
                      transition: 'transform 0.2s',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'scale(1.02)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'scale(1)';
                    }}
                  >
                    <BoxCard box={box} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .custom-marker {
          background: transparent !important;
          border: none !important;
        }
      `}</style>
    </div>
  );
};

export default HomePage;
