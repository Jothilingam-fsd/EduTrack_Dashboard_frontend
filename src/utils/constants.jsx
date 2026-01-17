
export const CATEGORIES = [
  'Science',
  'Math',
  'English',
  'History',
  'Geography',
  'Technology',
  'Arts',
  'Other'
];

export const CONTENT_TYPES = [
  { value: 'text', label: 'Text' },
  { value: 'image', label: 'Image' },
  { value: 'video', label: 'Video' },
  { value: '3d', label: '3D Object' }
];

export const HIGHLIGHT_COLORS = [
  { value: '#ffeb3b', label: 'Yellow' },
  { value: '#4caf50', label: 'Green' },
  { value: '#2196f3', label: 'Blue' },
  { value: '#ff9800', label: 'Orange' },
  { value: '#f44336', label: 'Red' }
];

export const CHART_COLORS = {
  primary: 'rgba(102, 126, 234, 0.8)',
  secondary: 'rgba(118, 75, 162, 0.8)',
  success: 'rgba(76, 175, 80, 0.8)',
  danger: 'rgba(244, 67, 54, 0.8)',
  warning: 'rgba(255, 152, 0, 0.8)',
  info: 'rgba(33, 150, 243, 0.8)'
};

export const API_ENDPOINTS = {
  AUTH: {
    REGISTER: '/auth/register',
    LOGIN: '/auth/login',
    ME: '/auth/me'
  },
  ARTICLES: {
    BASE: '/articles',
    BY_ID: (id) => `/articles/${id}`
  },
  ANALYTICS: {
    TEACHER: '/analytics/teacher/dashboard',
    STUDENT: '/analytics/student/dashboard'
  },
  TRACKING: {
    VIEW: '/tracking/view',
    PROGRESS: (id) => `/tracking/progress/${id}`
  },
  HIGHLIGHTS: {
    BASE: '/student/highlights',
    BY_ID: (id) => `/student/highlights/${id}`,
    BY_ARTICLE: (id) => `/student/highlights/article/${id}`
  }
};