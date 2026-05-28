const express = require('express');
const router = express.Router();
const { getHistorial, createHistorial, updateHistorial, deleteHistorial } = require('../controllers/historialController');
const { verificarToken } = require('../middlewares/authMiddleware');

router.use(verificarToken);

router.get('/:paciente_id', getHistorial);
router.post('/:paciente_id', createHistorial);
router.put('/:id', updateHistorial);
router.delete('/:id', deleteHistorial);

module.exports = router;