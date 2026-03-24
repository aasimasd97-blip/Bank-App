import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
});

// 🔐 Attach token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ⚠️ Handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.clear(); // better
    }

    return Promise.reject(
      error.response?.data?.message || "Something went wrong"
    );
  }
);

// 🔐 Auth Services
export const authService = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getCurrentUser: () => api.get('/auth/current-user'),
};

// 🏦 Account Services
export const accountService = {
  getAccounts: () => api.get('/account'),
  getBalance: (accountId) => api.get(`/account/${accountId}/balance`),
  getDetails: (accountId) => api.get(`/account/${accountId}/details`),
  createAccount: (data) => api.post('/account/create', data),
};

// 💸 Transaction Services
export const transactionService = {
  transfer: (accountId, data) =>
    api.post(`/transaction/${accountId}/transfer`, data),

  deposit: (accountId, data) =>
    api.post(`/transaction/${accountId}/deposit`, data),

  withdraw: (accountId, data) =>
    api.post(`/transaction/${accountId}/withdraw`, data),

  getHistory: (accountId, params) =>
    api.get(`/transaction/${accountId}/history`, { params }),
};

export default api;