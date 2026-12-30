import api from './api';

export const subscriptionService = {
  getPlans: () => api.get('/subscriptions/plans'),
  getCurrent: () => api.get('/current'),
  activate: (data) => api.post('/activate', data),
  upgrade: (data) => api.post('/upgrade', data),
};