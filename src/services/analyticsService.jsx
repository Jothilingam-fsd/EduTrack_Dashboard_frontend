import api from './api';

export const getTeacherDashboard = async (token) => {
  return await api.get('/analytics/teacher/dashboard', {
    headers: { Authorization: `Bearer ${token}` }
  });
};

export const getStudentDashboard = async (token) => {
  return await api.get('/analytics/student/dashboard', {
    headers: { Authorization: `Bearer ${token}` }
  });
};

export const trackView = async (articleId, duration, token) => {
  return await api.post('/tracking/view', 
    { articleId, duration },
    { headers: { Authorization: `Bearer ${token}` } }
  );
};

export const getProgress = async (articleId, token) => {
  return await api.get(`/tracking/progress/${articleId}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
};