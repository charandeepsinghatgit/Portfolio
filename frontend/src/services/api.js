import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      console.error('Unauthorized access');
    }
    return Promise.reject(error);
  }
);

/**
 * Projects API
 */
export const projectsAPI = {
  getAll: () => api.get('/projects'),
  getOne: (id) => api.get(`/projects/${id}`),
  getAllAdmin: () => api.get('/projects/admin/all'),
  create: (data) => api.post('/projects/admin', data),
  update: (id, data) => api.put(`/projects/admin/${id}`, data),
  delete: (id) => api.delete(`/projects/admin/${id}`),
};

/**
 * Skills API
 */
export const skillsAPI = {
  getAll: () => api.get('/skills'),
  update: (category, data) => api.put(`/skills/admin/${category}`, data),
};

/**
 * Personal Info API
 */
export const personalInfoAPI = {
  get: () => api.get('/personal-info'),
  update: (data) => api.put('/personal-info/admin', data),
};

/**
 * Auth API
 */
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  logout: () => api.post('/auth/logout'),
  getStatus: () => api.get('/auth/status'),
  changePassword: (data) => api.post('/auth/change-password', data),
};

export default api;
