import axios from 'axios';

const api = axios.create({ baseURL: '/api' });

// Attach admin password to requests that need it
export const adminApi = (password) => axios.create({
  baseURL: '/api',
  headers: { 'x-admin-password': password },
});

export default api;
