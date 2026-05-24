import api from './api';

export const activityService = {
  saveSession: (data) => api.post('/activity/session', data),
  getToday:    ()     => api.get('/activity/today'),
  getWeek:     ()     => api.get('/activity/week'),
};
