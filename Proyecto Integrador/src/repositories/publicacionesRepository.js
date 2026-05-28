import axios from 'axios';

const api = axios.create({ baseURL: (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_URL)
  ? import.meta.env.VITE_API_URL
  : '/api', timeout: 8000 });

class PublicacionesRepository {
  async getAll() {
    const res = await api.get('/publicaciones');
    return res.data;
  }

  async getById(id) {
    const res = await api.get(`/publicaciones/${id}`);
    return res.data;
  }

  async create(data) {
    const res = await api.post('/publicaciones', data);
    return res.data;
  }

  async update(id, data) {
    const res = await api.put(`/publicaciones/${id}`, data);
    return res.data;
  }

  async delete(id) {
    const res = await api.delete(`/publicaciones/${id}`);
    return res.data;
  }

  async search(query) {
    const res = await api.get('/publicaciones', { params: { q: query } });
    return res.data;
  }

  async getByUsuarioId(usuarioId) {
    const res = await api.get('/publicaciones', { params: { usuarioId } });
    return res.data;
  }

  async getRecent(limit = 10) {
    const res = await api.get('/publicaciones', { params: { limit } });
    return res.data;
  }
}

export default new PublicacionesRepository();