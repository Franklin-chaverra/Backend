const pool = require('../config/db');

exports.getAll = async (req, res, next) => {
  try {
    const [rows] = await pool.query('SELECT id, nombre FROM perfiles');
    res.json(rows);
  } catch (err) {
    next(err);
  }
};

exports.create = async (req, res, next) => {
  try {
    const { nombre } = req.body;
    const [result] = await pool.query('INSERT INTO perfiles (nombre) VALUES (?)', [nombre]);
    res.status(201).json({ id: result.insertId, nombre });
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { nombre } = req.body;
    await pool.query('UPDATE perfiles SET nombre = ? WHERE id = ?', [nombre, id]);
    res.json({ message: 'Actualizado' });
  } catch (err) {
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM perfiles WHERE id = ?', [id]);
    res.json({ message: 'Eliminado' });
  } catch (err) {
    next(err);
  }
};
