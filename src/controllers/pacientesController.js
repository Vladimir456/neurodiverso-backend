const { query } = require('../config/database');

const getPacientes = async (req, res) => {
  try {
    const result = await query(
      `SELECT id, nombre, apellido, fecha_nacimiento, genero, telefono, email, diagnostico, activo, created_at
       FROM pacientes WHERE activo = true ORDER BY apellido, nombre`
    );
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener pacientes', error: error.message });
  }
};

const getPaciente = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await query(
      `SELECT * FROM pacientes WHERE id = $1 AND activo = true`, [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Paciente no encontrado' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener paciente', error: error.message });
  }
};

const createPaciente = async (req, res) => {
  try {
    const { nombre, apellido, fecha_nacimiento, genero, telefono, email, direccion, diagnostico, observaciones } = req.body;
    const result = await query(
      `INSERT INTO pacientes (nombre, apellido, fecha_nacimiento, genero, telefono, email, direccion, diagnostico, observaciones)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING *`,
      [nombre, apellido, fecha_nacimiento, genero, telefono, email, direccion, diagnostico, observaciones]
    );
    res.status(201).json({ message: 'Paciente creado', paciente: result.rows[0] });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear paciente', error: error.message });
  }
};

const updatePaciente = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, apellido, fecha_nacimiento, genero, telefono, email, direccion, diagnostico, observaciones } = req.body;
    const result = await query(
      `UPDATE pacientes SET nombre=$1, apellido=$2, fecha_nacimiento=$3, genero=$4,
       telefono=$5, email=$6, direccion=$7, diagnostico=$8, observaciones=$9, updated_at=NOW()
       WHERE id=$10 AND activo=true RETURNING *`,
      [nombre, apellido, fecha_nacimiento, genero, telefono, email, direccion, diagnostico, observaciones, id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Paciente no encontrado' });
    }
    res.json({ message: 'Paciente actualizado', paciente: result.rows[0] });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar paciente', error: error.message });
  }
};

const deletePaciente = async (req, res) => {
  try {
    const { id } = req.params;
    await query(`UPDATE pacientes SET activo=false, updated_at=NOW() WHERE id=$1`, [id]);
    res.json({ message: 'Paciente eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar paciente', error: error.message });
  }
};

module.exports = { getPacientes, getPaciente, createPaciente, updatePaciente, deletePaciente };