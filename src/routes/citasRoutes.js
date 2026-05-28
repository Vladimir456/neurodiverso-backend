const express = require('express');
const router = express.Router();
const { getCitas, getCitasByFecha, createCita, updateEstadoCita, deleteCita } = require('../controllers/citasController');
const { verificarToken } = require('../middlewares/authMiddleware');

router.use(verificarToken);

router.get('/', getCitas);
router.get('/fecha/:fecha', getCitasByFecha);
router.post('/', createCita);
router.put('/:id', updateEstadoCita);
router.delete('/:id', deleteCita);

module.exports = router;