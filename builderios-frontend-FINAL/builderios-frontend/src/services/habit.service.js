import api from './api';

export const habitService = {
  getAll:   ()         => api.get('/habits'),
  create:   (data)     => api.post('/habits', data),
  update:   (id, data) => api.patch(`/habits/${id}`, data),
  delete:   (id)       => api.delete(`/habits/${id}`),
  checkIn:  (id)       => api.post(`/habits/${id}/checkin`),
};
