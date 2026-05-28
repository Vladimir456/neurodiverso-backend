const { query } = require('../config/database');

const getHistorial = async (req, res) => {
  try {
    const { paciente_id } = req.params;
    const result = await query(
      `SELECT h.*, u.nombre || ' ' || u.apellido AS terapeuta
       FROM historiales h
       JOIN usuarios u ON h.usuario_id = u.id
       WHERE h.paciente_id = $1
       ORDER BY h.fecha DESC`,
      [paciente_id]
    );
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener historial', error: error.message });
  }
};

const createHistorial = async (req, res) => {
  try {
    const { paciente_id } = req.params;
    const { fecha, descripcion, objetivos, logros, proximos_pasos } = req.body;
    const usuario_id = req.usuario.id;

    const result = await query(
      `INSERT INTO historiales (paciente_id, usuario_id, fecha, descripcion, objetivos, logros, proximos_pasos)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
      [paciente_id, usuario_id, fecha, descripcion, objetivos, logros, proximos_pasos]
    );
    res.status(201).json({ message: 'Registro creado', historial: result.rows[0] });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear historial', error: error.message });
  }
};

const updateHistorial = async (req, res) => {
  try {
    const { id } = req.params;
    const { fecha, descripcion, objetivos, logros, proximos_pasos } = req.body;
    const result = await query(
      `UPDATE historiales SET fecha=$1, descripcion=$2, objetivos=$3, logros=$4, proximos_pasos=$5
       WHERE id=$6 RETURNING *`,
      [fecha, descripcion, objetivos, logros, proximos_pasos, id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Registro no encontrado' });
    }
    res.json({ message: 'Registro actualizado', historial: result.rows[0] });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar historial', error: error.message });
  }
};

const deleteHistorial = async (req, res) => {
  try {
    const { id } = req.params;
    await query(`DELETE FROM historiales WHERE id=$1`, [id]);
    res.json({ message: 'Registro eliminado' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar historial', error: error.message });
  }
};

module.exports = { getHistorial, createHistorial, updateHistorial, deleteHistorial };