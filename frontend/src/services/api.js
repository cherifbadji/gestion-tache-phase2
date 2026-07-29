import axios from 'axios';

const api = axios.create({
  baseURL: '', // Empty because Vite proxy resolves relative requests to backend
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to inject token automatically
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor to handle common API errors (like 401)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // If unauthorized, token is likely invalid or expired
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token');
    }
    return Promise.reject(error);
  }
);

export default api;
