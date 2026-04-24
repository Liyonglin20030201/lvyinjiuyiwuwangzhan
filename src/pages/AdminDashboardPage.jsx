import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { orderService, boxService, calculateFillPercentage, MAX_BOX_CAPACITY_KG, ORDER_STATUSES } from '../services/api';
import OrderCard from '../components/OrderCard';
import ProgressBar from '../components/ProgressBar';

const AdminDashboardPage = ({ isLoggedIn, onLogout }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('orders');
  const [orders, setOrders] = useState([]);
  const [boxes, setBoxes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/admin');
      return;
    }
    fetchAllData();
  }, [isLoggedIn, navigate]);

  const fetchAllData = async () => {
    try {
      setLoading(true);
      setError('');
      const [ordersRes, boxesRes] = await Promise.all([
        orderService.getAll(),
        boxService.getAll(),
      ]);
      setOrders(ordersRes.data);
      setBoxes(boxesRes.data);
    } catch (err) {
      console.error('Error fetching data:', err);
      setError('获取数据失败，请刷新页面重试');
    } finally {
      setLoading(false);
    }
  };

  const calculateBoxFillPercentage = (boxId) => {
    const relatedOrders = orders.filter(
      (order) =>
        order.boxId === boxId &&
        (order.status === ORDER_STATUSES.PENDING || order.status === ORDER_STATUSES.PICKED)
    );
    const totalWeight = relatedOrders.reduce((sum, order) => sum + (order.weight || 0), 0);
    return calculateFillPercentage(totalWeight, MAX_BOX_CAPACITY_KG);
  };

  const updateBoxFillPercentage = async (boxId) => {
    const newPercentage = calculateBoxFillPercentage(boxId);
    try {
      await boxService.update(boxId, { fillPercentage: newPercentage });
      setBoxes((prev) =>
        prev.map((box) =>
          box.id === boxId ? { ...box, fillPercentage: newPercentage } : box
        )
      );
      return newPercentage;
    } catch (err) {
      console.error('Error updating box percentage:', err);
      throw err;
    }
  };

  const handleOrderStatusChange = async (orderId, newStatus) => {
    try {
      setSaving(orderId);
      setError('');
      setSuccess('');

      const order = orders.find((o) => o.id === orderId);
      if (!order) {
        throw new Error('订单不存在');
      }

      await orderService.updateStatus(orderId, newStatus);

      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
      );

      if (order.boxId && (newStatus === ORDER_STATUSES.PICKED || newStatus === ORDER_STATUSES.COMPLETED)) {
        const newPercentage = await updateBoxFillPercentage(order.boxId);
        setSuccess(`订单状态更新成功，回收箱 #${order.boxId} 满溢度已更新为 ${newPercentage}%`);
      } else if (order.boxId) {
        const newPercentage = await updateBoxFillPercentage(order.boxId);
        setSuccess(`订单状态更新成功，回收箱 #${order.boxId} 满溢度已重新计算为 ${newPercentage}%`);
      } else {
        setSuccess('订单状态更新成功');
      }

      setTimeout(() => setSuccess(''), 5000);
    } catch (err) {
      console.error('Error updating order status:', err);
      setError('更新订单状态失败，请稍后重试');
    } finally {
      setSaving(null);
    }
  };

  const handleLogout = () => {
    onLogout();
    navigate('/admin');
  };

  const getStats = () => {
    const totalOrders = orders.length;
    const pendingOrders = orders.filter((o) => o.status === ORDER_STATUSES.PENDING).length;
    const pickedOrders = orders.filter((o) => o.status === ORDER_STATUSES.PICKED).length;
    const completedOrders = orders.filter((o) => o.status === ORDER_STATUSES.COMPLETED).length;
    const totalBoxes = boxes.length;
    const fullBoxes = boxes.filter((b) => b.fillPercentage >= 80).length;
    return {
      totalOrders,
      pendingOrders,
      pickedOrders,
      completedOrders,
      totalBoxes,
      fullBoxes,
    };
  };

  const getBoxRelatedOrdersInfo = (boxId) => {
    const relatedOrders = orders.filter(
      (order) =>
        order.boxId === boxId &&
        (order.status === ORDER_STATUSES.PENDING || order.status === ORDER_STATUSES.PICKED)
    );
    const totalWeight = relatedOrders.reduce((sum, order) => sum + (order.weight || 0), 0);
    const totalBags = relatedOrders.reduce((sum, order) => sum + (order.bags || 0), 0);
    return { totalWeight, totalBags, orderCount: relatedOrders.length };
  };

  const stats = getStats();

  if (loading) {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
          backgroundColor: '#f8f9fa',
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <div
            style={{
              width: '50px',
              height: '50px',
              border: '4px solid #e0e0e0',
              borderTopColor: '#27ae60',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite',
              margin: '0 auto 16px',
            }}
          />
          <p style={{ color: '#666' }}>正在加载数据...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      <div
        style={{
          backgroundColor: 'white',
          borderBottom: '1px solid #e8e8e8',
          padding: '16px 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          position: 'sticky',
          top: 0,
          zIndex: 100,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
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
            ⚙️
          </div>
          <div>
            <h2 style={{ fontSize: '18px', color: '#2c3e50', margin: 0 }}>
              管理员后台
            </h2>
            <p style={{ fontSize: '12px', color: '#999', margin: 0 }}>
              管理预约订单和回收箱
            </p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          style={{
            padding: '8px 16px',
            fontSize: '14px',
            color: '#e74c3c',
            backgroundColor: 'rgba(231, 76, 60, 0.1)',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            transition: 'background-color 0.2s',
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = 'rgba(231, 76, 60, 0.15)';
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = 'rgba(231, 76, 60, 0.1)';
          }}
        >
          🚪 退出登录
        </button>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '24px 20px' }}>
        {error && (
          <div
            style={{
              backgroundColor: '#fef2f2',
              border: '1px solid #fecaca',
              borderRadius: '8px',
              padding: '12px 16px',
              marginBottom: '20px',
              color: '#dc2626',
              fontSize: '14px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <span>⚠️</span>
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div
            style={{
              backgroundColor: '#d1fae5',
              border: '1px solid #6ee7b7',
              borderRadius: '8px',
              padding: '12px 16px',
              marginBottom: '20px',
              color: '#065f46',
              fontSize: '14px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <span>✅</span>
            <span>{success}</span>
          </div>
        )}

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: '16px',
            marginBottom: '24px',
          }}
        >
          <div
            style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              padding: '16px',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
            }}
          >
            <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#27ae60', margin: '0 0 4px 0' }}>
              {stats.totalOrders}
            </p>
            <p style={{ fontSize: '13px', color: '#666', margin: 0 }}>总订单数</p>
          </div>
          <div
            style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              padding: '16px',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
            }}
          >
            <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#f39c12', margin: '0 0 4px 0' }}>
              {stats.pendingOrders}
            </p>
            <p style={{ fontSize: '13px', color: '#666', margin: 0 }}>待取件</p>
          </div>
          <div
            style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              padding: '16px',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
            }}
          >
            <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#3498db', margin: '0 0 4px 0' }}>
              {stats.pickedOrders}
            </p>
            <p style={{ fontSize: '13px', color: '#666', margin: 0 }}>已取件</p>
          </div>
          <div
            style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              padding: '16px',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
            }}
          >
            <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#27ae60', margin: '0 0 4px 0' }}>
              {stats.completedOrders}
            </p>
            <p style={{ fontSize: '13px', color: '#666', margin: 0 }}>已完成</p>
          </div>
          <div
            style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              padding: '16px',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
            }}
          >
            <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#2c3e50', margin: '0 0 4px 0' }}>
              {stats.totalBoxes}
            </p>
            <p style={{ fontSize: '13px', color: '#666', margin: 0 }}>回收箱总数</p>
          </div>
          <div
            style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              padding: '16px',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
            }}
          >
            <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#e74c3c', margin: '0 0 4px 0' }}>
              {stats.fullBoxes}
            </p>
            <p style={{ fontSize: '13px', color: '#666', margin: 0 }}>已满箱体</p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
          <button
            onClick={() => setActiveTab('orders')}
            style={{
              padding: '12px 24px',
              fontSize: '14px',
              fontWeight: activeTab === 'orders' ? '600' : '400',
              color: activeTab === 'orders' ? 'white' : '#666',
              backgroundColor: activeTab === 'orders' ? '#27ae60' : 'white',
              border: activeTab === 'orders' ? 'none' : '1px solid #ddd',
              borderRadius: '8px',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
          >
            📋 预约订单管理
          </button>
          <button
            onClick={() => setActiveTab('boxes')}
            style={{
              padding: '12px 24px',
              fontSize: '14px',
              fontWeight: activeTab === 'boxes' ? '600' : '400',
              color: activeTab === 'boxes' ? 'white' : '#666',
              backgroundColor: activeTab === 'boxes' ? '#27ae60' : 'white',
              border: activeTab === 'boxes' ? 'none' : '1px solid #ddd',
              borderRadius: '8px',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
          >
            🗑️ 回收箱管理
          </button>
        </div>

        {activeTab === 'orders' && (
          <div>
            <h3 style={{ fontSize: '18px', color: '#2c3e50', margin: '0 0 16px 0' }}>
              全部预约订单
            </h3>
            {orders.length === 0 ? (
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
                <p style={{ fontSize: '16px', color: '#666', margin: 0 }}>
                  暂无预约订单
                </p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {orders.map((order) => (
                  <div key={order.id} style={{ position: 'relative' }}>
                    <OrderCard order={order} onStatusChange={handleOrderStatusChange} isAdmin={true} />
                    {saving === order.id && (
                      <div
                        style={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          right: 0,
                          bottom: 0,
                          backgroundColor: 'rgba(255, 255, 255, 0.8)',
                          borderRadius: '12px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <div
                          style={{
                            width: '24px',
                            height: '24px',
                            border: '3px solid #e0e0e0',
                            borderTopColor: '#27ae60',
                            borderRadius: '50%',
                            animation: 'spin 1s linear infinite',
                          }}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'boxes' && (
          <div>
            <h3 style={{ fontSize: '18px', color: '#2c3e50', margin: '0 0 8px 0' }}>
              全部回收箱
            </h3>
            <p style={{ fontSize: '13px', color: '#999', margin: '0 0 16px 0' }}>
              💡 满溢百分比自动计算：根据关联的"待取件"和"已取件"订单的总重量（每箱最大容量 {MAX_BOX_CAPACITY_KG} 公斤）
            </p>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
                gap: '16px',
              }}
            >
              {boxes.map((box) => {
                const boxInfo = getBoxRelatedOrdersInfo(box.id);
                return (
                  <div
                    key={box.id}
                    style={{
                      backgroundColor: 'white',
                      borderRadius: '12px',
                      padding: '20px',
                      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
                      border: '1px solid #e8e8e8',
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
                          fontSize: '11px',
                          padding: '4px 10px',
                          borderRadius: '10px',
                          backgroundColor: 'rgba(39, 174, 96, 0.1)',
                          color: '#27ae60',
                          fontWeight: '600',
                        }}
                      >
                        📊 自动计算
                      </span>
                    </div>

                    <p
                      style={{
                        fontSize: '14px',
                        color: '#333',
                        lineHeight: '1.6',
                        marginBottom: '16px',
                      }}
                    >
                      📍 {box.address}
                    </p>

                    <div
                      style={{
                        backgroundColor: '#f8f9fa',
                        borderRadius: '8px',
                        padding: '12px',
                        marginBottom: '12px',
                      }}
                    >
                      <p style={{ fontSize: '12px', color: '#666', margin: '0 0 8px 0', fontWeight: '600' }}>
                        📈 关联订单统计（待取件/已取件）
                      </p>
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: 'repeat(3, 1fr)',
                          gap: '8px',
                        }}
                      >
                        <div style={{ textAlign: 'center' }}>
                          <p style={{ fontSize: '18px', fontWeight: 'bold', color: '#27ae60', margin: '0 0 2px 0' }}>
                            {boxInfo.orderCount}
                          </p>
                          <p style={{ fontSize: '11px', color: '#999', margin: 0 }}>订单数</p>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                          <p style={{ fontSize: '18px', fontWeight: 'bold', color: '#3498db', margin: '0 0 2px 0' }}>
                            {boxInfo.totalWeight}
                          </p>
                          <p style={{ fontSize: '11px', color: '#999', margin: 0 }}>总重量(kg)</p>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                          <p style={{ fontSize: '18px', fontWeight: 'bold', color: '#f39c12', margin: '0 0 2px 0' }}>
                            {boxInfo.totalBags}
                          </p>
                          <p style={{ fontSize: '11px', color: '#999', margin: 0 }}>总袋数</p>
                        </div>
                      </div>
                      <p style={{ fontSize: '11px', color: '#999', margin: '8px 0 0 0', textAlign: 'center' }}>
                        最大容量: {MAX_BOX_CAPACITY_KG} 公斤
                      </p>
                    </div>

                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                        <span style={{ fontSize: '13px', color: '#666' }}>满溢程度</span>
                        <span
                          style={{
                            fontSize: '16px',
                            fontWeight: 'bold',
                            color: box.fillPercentage >= 80 ? '#e74c3c' : box.fillPercentage >= 50 ? '#f39c12' : '#27ae60',
                          }}
                        >
                          {box.fillPercentage}%
                        </span>
                      </div>
                      <ProgressBar percentage={box.fillPercentage} />
                    </div>
                  </div>
                );
              })}
            </div>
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

export default AdminDashboardPage;
