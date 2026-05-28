import axios from 'axios';

const baseURL = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_URL)
  ? import.meta.env.VITE_API_URL
  : '/api';

const api = axios.create({
  baseURL,
  timeout: 8000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

class MediacionesApi {
  async getAll(params = {}) {
    try {
      const res = await api.get('/mediaciones', { params });
      return res;
    } catch (error) {
      throw error;
    }
  }

  async getById(id) {
    try {
      const res = await api.get(`/mediaciones/${id}`);
      return res;
    } catch (error) {
      throw error;
    }
  }

  async create(data) {
    try {
      const res = await api.post('/mediaciones', data);
      return res;
    } catch (error) {
      throw error;
    }
  }

  async update(id, data) {
    try {
      const res = await api.put(`/mediaciones/${id}`, data);
      return res;
    } catch (error) {
      throw error;
    }
  }

  async delete(id) {
    try {
      const res = await api.delete(`/mediaciones/${id}`);
      return res;
    } catch (error) {
      throw error;
    }
  }
}

export default new MediacionesApi();