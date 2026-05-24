import api from './api';

export const userService = {
  updateProfile: (data) => api.put('/user/profile', data),
  changePassword: (data) => api.put('/user/password', data),
  deleteAccount: () => api.delete('/user/account'),
};
