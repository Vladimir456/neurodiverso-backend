const express = require('express');
const router = express.Router();
const { getPacientes, getPaciente, createPaciente, updatePaciente, deletePaciente } = require('../controllers/pacientesController');
const { verificarToken } = require('../middlewares/authMiddleware');
const { generarInformePaciente } = require('../services/pdfService');
const { query } = require('../config/database');

router.get('/:id/informe', async (req, res) => {
  try {
    const { id } = req.params;
    const paciente = await query('SELECT * FROM pacientes WHERE id = $1', [id]);
    if (paciente.rows.length === 0) {
      return res.status(404).json({ message: 'Paciente no encontrado' });
    }
    const historiales = await query(
      `SELECT h.*, u.nombre || ' ' || u.apellido AS terapeuta
       FROM historiales h JOIN usuarios u ON h.usuario_id = u.id
       WHERE h.paciente_id = $1 ORDER BY h.fecha DESC`, [id]
    );
    generarInformePaciente(paciente.rows[0], historiales.rows, res);
  } catch (error) {
    res.status(500).json({ message: 'Error generando informe', error: error.message });
  }
});


router.use(verificarToken);

router.get('/', getPacientes);
router.get('/:id', getPaciente);
router.post('/', createPaciente);
router.put('/:id', updatePaciente);
router.delete('/:id', deletePaciente);

module.exports = router;