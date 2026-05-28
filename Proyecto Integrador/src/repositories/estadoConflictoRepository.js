import axios from 'axios';

const api = axios.create({ baseURL: (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_URL)
  ? import.meta.env.VITE_API_URL
  : '/api', timeout: 8000 });

class EstadoConflictoRepository {
  async getAll() {
    const res = await api.get('/estados_conflicto');
    return res.data;
  }

  async getById(id) {
    const res = await api.get(`/estados_conflicto/${id}`);
    return res.data;
  }

  async create(data) {
    const res = await api.post('/estados_conflicto', data);
    return res.data;
  }

  async update(id, data) {
    const res = await api.put(`/estados_conflicto/${id}`, data);
    return res.data;
  }

  async delete(id) {
    const res = await api.delete(`/estados_conflicto/${id}`);
    return res.data;
  }

  async search(query) {
    const res = await api.get('/estados_conflicto', { params: { q: query } });
    return res.data;
  }

  async filter(filters) {
    const res = await api.get('/estados_conflicto', { params: filters });
    return res.data;
  }
}

export default new EstadoConflictoRepository();