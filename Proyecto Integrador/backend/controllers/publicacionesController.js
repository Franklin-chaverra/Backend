const pool = require('../config/db');

exports.getAll = async (req, res, next) => {
  try { const [rows] = await pool.query('SELECT * FROM publicaciones'); res.json(rows); } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try { const { usuarioId, contenido, imagen } = req.body; const [result] = await pool.query('INSERT INTO publicaciones (usuarioId, contenido, imagen) VALUES (?, ?, ?)', [usuarioId, contenido, imagen || null]); res.status(201).json({ id: result.insertId }); } catch (err) { next(err); }
};
