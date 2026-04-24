import axios from 'axios';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const boxService = {
  getAll: () => api.get('/boxes'),
  getById: (id) => api.get(`/boxes/${id}`),
  update: (id, data) => api.patch(`/boxes/${id}`, data),
};

export const orderService = {
  getAll: () => api.get('/orders'),
  getByUserId: (userId) => api.get(`/orders?userId=${userId}`),
  create: (order) => api.post('/orders', order),
  updateStatus: (id, status) => api.patch(`/orders/${id}`, { status }),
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
