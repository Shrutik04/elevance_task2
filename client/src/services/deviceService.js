import api from './api';

export const deviceService = {
  getDevices: () => api.get('/'),
  register: (data) => api.post('/register', data),
  remove: (id) => api.delete(`/${id}`),
  check: (deviceId) => api.get(`/check/${deviceId}`),
};