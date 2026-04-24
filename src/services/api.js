import axios from 'axios';

const API_BASE_URL = '/api';

export const MAX_BOX_CAPACITY_KG = 50;

export const ORDER_STATUSES = {
  PENDING: '待取件',
  PICKED: '已取件',
  COMPLETED: '已完成',
};

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getCurrentTimestamp = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = (now.getMonth() + 1).toString().padStart(2, '0');
  const day = now.getDate().toString().padStart(2, '0');
  const hours = now.getHours().toString().padStart(2, '0');
  const minutes = now.getMinutes().toString().padStart(2, '0');
  const seconds = now.getSeconds().toString().padStart(2, '0');
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
};

export const formatDateTime = (timestamp) => {
  if (!timestamp) return '-';
  return timestamp;
};

export const calculateFillPercentage = (totalWeight, maxCapacity = MAX_BOX_CAPACITY_KG) => {
  if (totalWeight <= 0) return 0;
  const percentage = Math.round((totalWeight / maxCapacity) * 100);
  return Math.min(100, percentage);
};

export const boxService = {
  getAll: () => api.get('/boxes'),
  getById: (id) => api.get(`/boxes/${id}`),
  update: (id, data) => api.patch(`/boxes/${id}`, data),
};

export const orderService = {
  getAll: () => api.get('/orders'),
  getByUserId: (userId) => api.get(`/orders?userId=${userId}`),
  create: (order) => api.post('/orders', order),
  updateStatus: (id, status) => api.patch(`/orders/${id}`, {
    status,
    statusUpdatedAt: getCurrentTimestamp(),
  }),
};

export const generateOrderNo = () => {
  const now = new Date();
  const dateStr = now.getFullYear().toString() +
    (now.getMonth() + 1).toString().padStart(2, '0') +
    now.getDate().toString().padStart(2, '0');
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `LV${dateStr}${random}`;
};

export const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: 'admin123',
};

export default api;
