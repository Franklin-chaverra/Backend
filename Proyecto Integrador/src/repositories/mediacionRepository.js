import axios from 'axios';

const api = axios.create({ baseURL: (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_URL)
  ? import.meta.env.VITE_API_URL
  : '/api', timeout: 8000 });

class MediacionRepository {
  async getAll() {
    const res = await api.get('/mediaciones');
    return res.data;
  }

  async getById(id) {
    const res = await api.get(`/mediaciones/${id}`);
    return res.data;
  }

  async create(data) {
    const res = await api.post('/mediaciones', data);
    return res.data;
  }

  async update(id, data) {
    const res = await api.put(`/mediaciones/${id}`, data);
    return res.data;
  }

  async delete(id) {
    const res = await api.delete(`/mediaciones/${id}`);
    return res.data;
  }

  async search(query) {
    const res = await api.get('/mediaciones', { params: { q: query } });
    return res.data;
  }

  async paginate(page = 1, limit = 10) {
    const res = await api.get('/mediaciones', { params: { page, limit } });
    return res.data;
  }

  async filter(filters) {
    const res = await api.get('/mediaciones', { params: filters });
    return res.data;
  }
}

export default new MediacionRepository();