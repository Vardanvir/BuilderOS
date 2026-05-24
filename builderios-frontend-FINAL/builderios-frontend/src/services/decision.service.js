import api from './api';

export const decisionService = {
  analyze:       (data)        => api.post('/decisions/analyze', data),
  getHistory:    ()            => api.get('/decisions'),
  updateOutcome: (id, outcome) => api.patch(`/decisions/${id}/outcome`, { outcome }),
  delete:        (id)          => api.delete(`/decisions/${id}`),
};
