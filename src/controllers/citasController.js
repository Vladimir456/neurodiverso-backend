const { query } = require('../config/database');

const getCitas = async (req, res) => {
  try {
    const result = await query(
      `SELECT c.id, c.fecha, c.hora, c.duracion, c.tipo_terapia, c.estado, c.notas,
              p.nombre || ' ' || p.apellido AS paciente,
              p.telefono AS telefono_paciente,
              u.nombre || ' ' || u.apellido AS terapeuta
       FROM citas c
       JOIN pacientes p ON c.paciente_id = p.id
       JOIN usuarios u ON c.usuario_id = u.id
       ORDER BY c.fecha DESC, c.hora ASC`
    );
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener citas', error: error.message });
  }
};

const getCitasByFecha = async (req, res) => {
  try {
    const { fecha } = req.params;
    const result = await query(
      `SELECT c.id, c.fecha, c.hora, c.duracion, c.tipo_terapia, c.estado, c.notas,
              p.nombre || ' ' || p.apellido AS paciente,
              p.telefono AS telefono_paciente
       FROM citas c
       JOIN pacientes p ON c.paciente_id = p.id
       WHERE c.fecha = $1
       ORDER BY c.hora ASC`,
      [fecha]
    );
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener citas', error: error.message });
  }
};

const createCita = async (req, res) => {
  try {
    const { paciente_id, fecha, hora, duracion, tipo_terapia, notas } = req.body;
    const usuario_id = req.usuario.id;

    const conflicto = await query(
      `SELECT id FROM citas WHERE fecha = $1 AND hora = $2 AND estado != 'cancelada'`,
      [fecha, hora]
    );
    if (conflicto.rows.length > 0) {
      return res.status(400).json({ message: 'Ya existe una cita en ese horario' });
    }

    const result = await query(
      `INSERT INTO citas (paciente_id, usuario_id, fecha, hora, duracion, tipo_terapia, notas)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
      [paciente_id, usuario_id, fecha, hora, duracion || 60, tipo_terapia, notas]
    );
    res.status(201).json({ message: 'Cita creada', cita: result.rows[0] });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear cita', error: error.message });
  }
};

const updateEstadoCita = async (req, res) => {
  try {
    const { id } = req.params;
    const { estado, notas } = req.body;
    const estados = ['pendiente', 'confirmada', 'completada', 'cancelada'];
    if (!estados.includes(estado)) {
      return res.status(400).json({ message: 'Estado inválido' });
    }
    const result = await query(
      `UPDATE citas SET estado=$1, notas=$2, updated_at=NOW() WHERE id=$3 RETURNING *`,
      [estado, notas, id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Cita no encontrada' });
    }
    res.json({ message: 'Cita actualizada', cita: result.rows[0] });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar cita', error: error.message });
  }
};

const deleteCita = async (req, res) => {
  try {
    const { id } = req.params;
    await query(`UPDATE citas SET estado='cancelada', updated_at=NOW() WHERE id=$1`, [id]);
    res.json({ message: 'Cita cancelada correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al cancelar cita', error: error.message });
  }
};

module.exports = { getCitas, getCitasByFecha, createCita, updateEstadoCita, deleteCita };