import api from './api';

export const goalService = {
  getAll:   (params) => api.get('/goals', { params }),
  getOne:   (id)     => api.get(`/goals/${id}`),
  create:   (data)   => api.post('/goals', data),
  update:   (id, data) => api.patch(`/goals/${id}`, data),
  updateProgress: (id, progress) => api.patch(`/goals/${id}/progress`, { progress }),
  delete:   (id)     => api.delete(`/goals/${id}`),
};
