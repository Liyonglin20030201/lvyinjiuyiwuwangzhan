import React, { useState, useEffect } from 'react';
import { orderService, boxService, generateOrderNo, getCurrentTimestamp } from '../services/api';

const OrderPage = () => {
  const [formData, setFormData] = useState({
    weight: '',
    bags: '',
    pickupTime: '',
    userId: 'user123',
    boxId: '',
  });
  const [boxes, setBoxes] = useState([]);
  const [loadingBoxes, setLoadingBoxes] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchBoxes();
  }, []);

  const fetchBoxes = async () => {
    try {
      setLoadingBoxes(true);
      const response = await boxService.getAll();
      setBoxes(response.data);
      if (response.data.length > 0) {
        setFormData((prev) => ({ ...prev, boxId: response.data[0].id.toString() }));
      }
    } catch (err) {
      console.error('Error fetching boxes:', err);
    } finally {
      setLoadingBoxes(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(null);

    if (!formData.weight || !formData.bags || !formData.pickupTime || !formData.boxId) {
      setError('请填写所有必填项');
      return;
    }

    if (parseFloat(formData.weight) <= 0) {
      setError('衣物重量必须大于0');
      return;
    }

    if (parseInt(formData.bags) <= 0) {
      setError('衣物袋数必须大于0');
      return;
    }

    try {
      setSubmitting(true);
      const orderNo = generateOrderNo();
      const order = {
        orderNo,
        userId: formData.userId,
        boxId: parseInt(formData.boxId),
        weight: parseFloat(formData.weight),
        bags: parseInt(formData.bags),
        pickupTime: formData.pickupTime,
        status: '待取件',
        statusUpdatedAt: getCurrentTimestamp(),
      };

      await orderService.create(order);
      setSuccess(orderNo);
      setFormData({
        weight: '',
        bags: '',
        pickupTime: '',
        userId: 'user123',
        boxId: boxes.length > 0 ? boxes[0].id.toString() : '',
      });
    } catch (err) {
      console.error('Error submitting order:', err);
      setError('提交预约失败，请稍后重试');
    } finally {
      setSubmitting(false);
    }
  };

  const getMinDateTime = () => {
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    return now.toISOString().slice(0, 16);
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8f9fa', padding: '40px 20px' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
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
            📦
          </div>
          <h1 style={{ fontSize: '28px', color: '#2c3e50', margin: '0 0 8px 0' }}>
            预约上门回收
          </h1>
          <p style={{ fontSize: '14px', color: '#666', margin: 0 }}>
            填写以下信息，我们将安排专人上门收取旧衣物
          </p>
        </div>

        {success && (
          <div
            style={{
              backgroundColor: '#d1fae5',
              border: '1px solid #6ee7b7',
              borderRadius: '12px',
              padding: '24px',
              marginBottom: '24px',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: '48px', marginBottom: '12px' }}>✅</div>
            <h3 style={{ fontSize: '18px', color: '#065f46', margin: '0 0 8px 0' }}>
              预约提交成功！
            </h3>
            <p style={{ fontSize: '14px', color: '#047857', margin: '0 0 12px 0' }}>
              您的预约单号是：
            </p>
            <p
              style={{
                fontSize: '20px',
                fontWeight: 'bold',
                color: '#065f46',
                backgroundColor: 'white',
                padding: '12px 24px',
                borderRadius: '8px',
                display: 'inline-block',
                letterSpacing: '2px',
              }}
            >
              {success}
            </p>
            <p style={{ fontSize: '13px', color: '#065f46', marginTop: '12px', opacity: 0.8 }}>
              请妥善保存此单号，工作人员将按预约时间上门取件
            </p>
          </div>
        )}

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

        <form onSubmit={handleSubmit} style={{ backgroundColor: 'white', borderRadius: '16px', padding: '32px', boxShadow: '0 2px 12px rgba(0, 0, 0, 0.08)' }}>
          <div style={{ marginBottom: '24px' }}>
            <label
              style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: '600',
                color: '#333',
                marginBottom: '8px',
              }}
            >
              👤 用户ID
            </label>
            <input
              type="text"
              name="userId"
              value={formData.userId}
              onChange={handleInputChange}
              style={{
                width: '100%',
                padding: '12px 16px',
                fontSize: '15px',
                border: '1px solid #ddd',
                borderRadius: '8px',
                outline: 'none',
                transition: 'border-color 0.2s, box-shadow 0.2s',
                backgroundColor: '#f8f9fa',
                color: '#666',
                boxSizing: 'border-box',
              }}
              placeholder="请输入您的用户ID"
              onFocus={(e) => {
                e.target.style.borderColor = '#27ae60';
                e.target.style.boxShadow = '0 0 0 3px rgba(39, 174, 96, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#ddd';
                e.target.style.boxShadow = 'none';
              }}
            />
            <p style={{ fontSize: '12px', color: '#999', marginTop: '6px', marginBottom: 0 }}>
              用于查询您的历史预约记录
            </p>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label
              style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: '600',
                color: '#333',
                marginBottom: '8px',
              }}
            >
              🗑️ 选择回收箱<span style={{ color: '#e74c3c' }}>*</span>
            </label>
            <select
              name="boxId"
              value={formData.boxId}
              onChange={handleInputChange}
              disabled={loadingBoxes}
              style={{
                width: '100%',
                padding: '12px 16px',
                fontSize: '15px',
                border: '1px solid #ddd',
                borderRadius: '8px',
                outline: 'none',
                transition: 'border-color 0.2s, box-shadow 0.2s',
                backgroundColor: 'white',
                cursor: loadingBoxes ? 'not-allowed' : 'pointer',
                boxSizing: 'border-box',
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#27ae60';
                e.target.style.boxShadow = '0 0 0 3px rgba(39, 174, 96, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#ddd';
                e.target.style.boxShadow = 'none';
              }}
            >
              {loadingBoxes ? (
                <option value="">加载中...</option>
              ) : boxes.length === 0 ? (
                <option value="">暂无回收箱</option>
              ) : (
                boxes.map((box) => (
                  <option key={box.id} value={box.id}>
                    #{box.id} - {box.address}
                  </option>
                ))
              )}
            </select>
            <p style={{ fontSize: '12px', color: '#999', marginTop: '6px', marginBottom: 0 }}>
              选择您附近的回收箱
            </p>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label
              style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: '600',
                color: '#333',
                marginBottom: '8px',
              }}
            >
              ⚖️ 衣物重量估算（公斤）<span style={{ color: '#e74c3c' }}>*</span>
            </label>
            <input
              type="number"
              name="weight"
              value={formData.weight}
              onChange={handleInputChange}
              min="0.1"
              step="0.1"
              style={{
                width: '100%',
                padding: '12px 16px',
                fontSize: '15px',
                border: '1px solid #ddd',
                borderRadius: '8px',
                outline: 'none',
                transition: 'border-color 0.2s, box-shadow 0.2s',
                boxSizing: 'border-box',
              }}
              placeholder="例如：5.5"
              onFocus={(e) => {
                e.target.style.borderColor = '#27ae60';
                e.target.style.boxShadow = '0 0 0 3px rgba(39, 174, 96, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#ddd';
                e.target.style.boxShadow = 'none';
              }}
            />
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label
              style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: '600',
                color: '#333',
                marginBottom: '8px',
              }}
            >
              🛍️ 衣物袋数<span style={{ color: '#e74c3c' }}>*</span>
            </label>
            <input
              type="number"
              name="bags"
              value={formData.bags}
              onChange={handleInputChange}
              min="1"
              style={{
                width: '100%',
                padding: '12px 16px',
                fontSize: '15px',
                border: '1px solid #ddd',
                borderRadius: '8px',
                outline: 'none',
                transition: 'border-color 0.2s, box-shadow 0.2s',
                boxSizing: 'border-box',
              }}
              placeholder="例如：3"
              onFocus={(e) => {
                e.target.style.borderColor = '#27ae60';
                e.target.style.boxShadow = '0 0 0 3px rgba(39, 174, 96, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#ddd';
                e.target.style.boxShadow = 'none';
              }}
            />
          </div>

          <div style={{ marginBottom: '32px' }}>
            <label
              style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: '600',
                color: '#333',
                marginBottom: '8px',
              }}
            >
              🕐 期望上门时间<span style={{ color: '#e74c3c' }}>*</span>
            </label>
            <input
              type="datetime-local"
              name="pickupTime"
              value={formData.pickupTime}
              onChange={handleInputChange}
              min={getMinDateTime()}
              style={{
                width: '100%',
                padding: '12px 16px',
                fontSize: '15px',
                border: '1px solid #ddd',
                borderRadius: '8px',
                outline: 'none',
                transition: 'border-color 0.2s, box-shadow 0.2s',
                boxSizing: 'border-box',
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#27ae60';
                e.target.style.boxShadow = '0 0 0 3px rgba(39, 174, 96, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#ddd';
                e.target.style.boxShadow = 'none';
              }}
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            style={{
              width: '100%',
              padding: '14px 24px',
              fontSize: '16px',
              fontWeight: '600',
              color: 'white',
              backgroundColor: '#27ae60',
              border: 'none',
              borderRadius: '8px',
              cursor: submitting ? 'not-allowed' : 'pointer',
              opacity: submitting ? 0.7 : 1,
              transition: 'background-color 0.2s, transform 0.2s',
            }}
            onMouseEnter={(e) => {
              if (!submitting) {
                e.target.style.backgroundColor = '#219150';
              }
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = '#27ae60';
            }}
          >
            {submitting ? (
              <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                <span
                  style={{
                    width: '18px',
                    height: '18px',
                    border: '2px solid rgba(255,255,255,0.3)',
                    borderTopColor: 'white',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite',
                  }}
                />
                提交中...
              </span>
            ) : (
              '📤 提交预约'
            )}
          </button>
        </form>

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

export default OrderPage;
