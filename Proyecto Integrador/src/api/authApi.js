import axios from 'axios';

const baseURL = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_URL)
  ? import.meta.env.VITE_API_URL
  : '/api';

const api = axios.create({
  baseURL,
  timeout: 8000,
});

// attach token if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

class AuthApi {
  async login(credentials) {
    const res = await api.post('/auth/login', credentials);
    // store token and userSession
    if (res.data.token) {
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('userSession', JSON.stringify(res.data.user));
    }
    return res;
  }

  async register(userData) {
    const res = await api.post('/auth/register', userData);
    if (res.data.token) {
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('userSession', JSON.stringify(res.data.user));
    }
    return res;
  }

  async logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('userSession');
    return { data: { message: 'Logged out' } };
  }

  async refreshToken() {
    // Implement if backend provides refresh tokens
    throw new Error('Not implemented');
  }

  async getCurrentUser() {
    const user = localStorage.getItem('userSession');
    if (!user) throw { response: { status: 401, data: { message: 'No autenticado' } } };
    return { data: JSON.parse(user) };
  }
}

export default new AuthApi();