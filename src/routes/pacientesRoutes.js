const express = require('express');
const router = express.Router();
const { getPacientes, getPaciente, createPaciente, updatePaciente, deletePaciente } = require('../controllers/pacientesController');
const { verificarToken } = require('../middlewares/authMiddleware');

router.use(verificarToken);

router.get('/', getPacientes);
router.get('/:id', getPaciente);
router.post('/', createPaciente);
router.put('/:id', updatePaciente);
router.delete('/:id', deletePaciente);

module.exports = router;