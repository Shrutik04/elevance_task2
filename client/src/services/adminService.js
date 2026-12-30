import api from './api';

export const adminService = {
  getDashboard: () => api.get('/dashboard'),
  getUsers: (params) => api.get('/users', { params }),
  getVideos: (params) => api.get('/videos', { params }),
  getDownloads: (params) => api.get('/downloads', { params }),
  getAuditLogs: (params) => api.get('/audit-logs', { params }),
  updatePlan: (id, data) => api.put(`/plans/${id}`, data),
  updateUserSubscription: (id, data) => api.put(`/users/${id}/subscription`, data),
};