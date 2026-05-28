const pool = require('../config/db');

exports.getAll = async (req, res, next) => {
  try { const [rows] = await pool.query('SELECT * FROM notificaciones'); res.json(rows); } catch (err) { next(err); }
};
