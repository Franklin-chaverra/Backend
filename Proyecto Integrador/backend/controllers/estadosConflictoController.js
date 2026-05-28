const pool = require('../config/db');

exports.getAll = async (req, res, next) => {
  try {
    const [rows] = await pool.query('SELECT * FROM estados_conflicto');
    res.json(rows);
  } catch (err) {
    next(err);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const [rows] = await pool.query('SELECT * FROM estados_conflicto WHERE id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ message: 'Not found' });
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
};

exports.create = async (req, res, next) => {
  try {
    const { nombre } = req.body;
    const [result] = await pool.query('INSERT INTO estados_conflicto (nombre) VALUES (?)', [nombre]);
    const [row] = await pool.query('SELECT * FROM estados_conflicto WHERE id = ?', [result.insertId]);
    res.status(201).json(row[0]);
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const { nombre } = req.body;
    await pool.query('UPDATE estados_conflicto SET nombre = ? WHERE id = ?', [nombre, req.params.id]);
    const [row] = await pool.query('SELECT * FROM estados_conflicto WHERE id = ?', [req.params.id]);
    res.json(row[0]);
  } catch (err) {
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    await pool.query('DELETE FROM estados_conflicto WHERE id = ?', [req.params.id]);
    res.json({ message: 'Deleted' });
  } catch (err) {
    next(err);
  }
};
