import api from './api';

export const downloadService = {
  authorize: (data) => api.post('/authorize', data),
  start: (sessionId) => api.post(`/${sessionId}/start`),
  complete: (sessionId) => api.post(`/${sessionId}/complete`),
  fail: (sessionId, data) => api.post(`/${sessionId}/fail`, data),
  stream: (token) => api.get(`/stream/${token}`),
  history: (params) => api.get('/history', { params }),
  quota: () => api.get('/quota'),
};