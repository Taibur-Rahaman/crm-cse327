// Keep axios-based client and exports below (already present)
import axios, { AxiosInstance } from 'axios';
import { getAccessToken, refreshAccessToken, getRefreshToken, setAuthTokens, clearAuthTokens } from './auth';
import { IssueFormData, ContactFormData } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000/api';

// Create axios instance
const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = getAccessToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor to handle token refresh
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // If error is 401 and we haven't retried yet
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = getRefreshToken();
        if (refreshToken) {
          const newTokens = await refreshAccessToken(refreshToken);
          setAuthTokens(newTokens);
          
          // Retry original request with new token
          originalRequest.headers.Authorization = `Bearer ${newTokens.accessToken}`;
          return apiClient(originalRequest);
        }
      } catch (refreshError) {
        // Refresh failed, clear tokens and redirect to login
        clearAuthTokens();
        if (typeof window !== 'undefined') {
          window.location.href = '/login';
        }
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default apiClient;

// API methods for Issues
export const issuesAPI = {
  getAll: () => apiClient.get('/issues'),
  getById: (id: string) => apiClient.get(`/issues/${id}`),
  create: (data: IssueFormData) => apiClient.post('/issues', data),
  update: (id: string, data: Partial<IssueFormData>) => apiClient.put(`/issues/${id}`, data),
  delete: (id: string) => apiClient.delete(`/issues/${id}`),
  getStats: () => apiClient.get('/issues/stats'),
};

// API methods for Contacts
export const contactsAPI = {
  getAll: (search?: string) => apiClient.get('/contacts', { params: { search } }),
  getById: (id: string) => apiClient.get(`/contacts/${id}`),
  create: (data: ContactFormData) => apiClient.post('/contacts', data),
  update: (id: string, data: Partial<ContactFormData>) => apiClient.put(`/contacts/${id}`, data),
  delete: (id: string) => apiClient.delete(`/contacts/${id}`),
};

// API methods for Users
export const usersAPI = {
  getAll: () => apiClient.get('/users'),
  getMe: () => apiClient.get('/users/me'),
};
