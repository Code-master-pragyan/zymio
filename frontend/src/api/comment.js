import api from './axios';

export const getComments = async (postId, cursor = null, limit = 20) => {
  const params = new URLSearchParams();
  if (cursor) params.append('cursor', cursor);
  params.append('limit', limit);
  
  const response = await api.get(`/posts/${postId}/comments?${params.toString()}`);
  return response.data.data;
};

export const createComment = async (postId, content) => {
  const response = await api.post(`/posts/${postId}/comments`, { content });
  return response.data.data;
};

export const createReply = async (commentId, content) => {
  const response = await api.post(`/comments/${commentId}/reply`, { content });
  return response.data.data;
};

export const toggleCommentLike = async (commentId) => {
  const response = await api.post(`/comments/${commentId}/like`);
  return response.data.data;
};
