import api from './api';

export const getArticles = async (filters = {}) => {
  const params = new URLSearchParams(filters).toString();
  return await api.get(`/articles?${params}`);
};

export const getArticle = async (id) => {
  return await api.get(`/articles/${id}`);
};

export const createArticle = async (articleData, token) => {
  return await api.post('/articles', articleData, {
    headers: { Authorization: `Bearer ${token}` }
  });
};

export const updateArticle = async (id, articleData, token) => {
  return await api.put(`/articles/${id}`, articleData, {
    headers: { Authorization: `Bearer ${token}` }
  });
};

export const deleteArticle = async (id, token) => {
  return await api.delete(`/articles/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
};