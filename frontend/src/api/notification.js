import api from './axios';

export const notificationApi = {
  getNotifications: async (cursor = null, type = 'all', limit = 20) => {
    const params = new URLSearchParams();
    if (cursor) params.append('cursor', cursor);
    if (type !== 'all') params.append('type', type);
    params.append('limit', limit);
    
    const response = await api.get(`/notifications?${params.toString()}`);
    return response.data;
  },

  getUnreadCount: async () => {
    const response = await api.get('/notifications/unread');
    return response.data;
  },

  markAsRead: async (id) => {
    const response = await api.put(`/notifications/${id}/read`);
    return response.data;
  }
};
