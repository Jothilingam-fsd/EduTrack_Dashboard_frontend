import api from './api';

export const createHighlight = async (highlightData, token) => {
  return await api.post('/student/highlights', highlightData, {
    headers: { Authorization: `Bearer ${token}` }
  });
};

export const getHighlights = async (articleId, token) => {
  return await api.get(`/student/highlights/article/${articleId}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
};

export const getAllHighlights = async (token) => {
  return await api.get('/student/highlights', {
    headers: { Authorization: `Bearer ${token}` }
  });
};

export const updateHighlight = async (id, highlightData, token) => {
  return await api.put(`/student/highlights/${id}`, highlightData, {
    headers: { Authorization: `Bearer ${token}` }
  });
};

export const deleteHighlight = async (id, token) => {
  return await api.delete(`/student/highlights/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
};