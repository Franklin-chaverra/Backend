const pool = require('../config/db');

exports.getAll = async (req, res, next) => {
  try { const [rows] = await pool.query('SELECT * FROM mediaciones'); res.json(rows); } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const { conflictoId, mediadorId, estadoConflictoId, fechaMediacion, lugar, observaciones } = req.body;
    const [result] = await pool.query('INSERT INTO mediaciones (conflictoId, mediadorId, estadoConflictoId, fechaMediacion, lugar, observaciones) VALUES (?, ?, ?, ?, ?, ?)', [conflictoId, mediadorId, estadoConflictoId, fechaMediacion, lugar, observaciones]);
    res.status(201).json({ id: result.insertId });
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try { const { id } = req.params; const updates = req.body; const fields = Object.keys(updates); if (!fields.length) return res.status(400).json({ message: 'No hay datos' }); const sets = fields.map(f=>`${f} = ?`).join(', '); const values = fields.map(f=>updates[f]); values.push(id); await pool.query(`UPDATE mediaciones SET ${sets} WHERE id = ?`, values); res.json({ message: 'Actualizado' }); } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try { await pool.query('DELETE FROM mediaciones WHERE id = ?', [req.params.id]); res.json({ message: 'Eliminado' }); } catch (err) { next(err); }
};
