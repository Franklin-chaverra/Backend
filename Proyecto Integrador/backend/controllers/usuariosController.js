const pool = require('../config/db');

exports.getAll = async (req, res, next) => {
  try {
    const [rows] = await pool.query('SELECT id, nombre, email, perfil_id FROM usuarios');
    res.json(rows);
  } catch (err) {
    next(err);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query('SELECT id, nombre, email, perfil_id FROM usuarios WHERE id = ?', [id]);
    if (!rows.length) return res.status(404).json({ message: 'Usuario no encontrado' });
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
};

exports.create = async (req, res, next) => {
  try {
    const { nombre, email, password, perfil_id } = req.body;
    const [existing] = await pool.query('SELECT id FROM usuarios WHERE email = ?', [email]);
    if (existing.length) return res.status(400).json({ message: 'Email ya registrado' });
    const [result] = await pool.query('INSERT INTO usuarios (nombre, email, password, perfil_id) VALUES (?, ?, ?, ?)', [nombre, email, password, perfil_id || 3]);
    res.status(201).json({ id: result.insertId, nombre, email, perfil_id: perfil_id || 3 });
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    const fields = Object.keys(updates);
    if (!fields.length) return res.status(400).json({ message: 'No hay datos para actualizar' });
    const sets = fields.map(f => `${f} = ?`).join(', ');
    const values = fields.map(f => updates[f]);
    values.push(id);
    await pool.query(`UPDATE usuarios SET ${sets} WHERE id = ?`, values);
    res.json({ message: 'Actualizado' });
  } catch (err) {
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM usuarios WHERE id = ?', [id]);
    res.json({ message: 'Eliminado' });
  } catch (err) {
    next(err);
  }
};
