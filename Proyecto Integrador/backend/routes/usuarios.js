const express = require('express');
const router = express.Router();
const usuariosController = require('../controllers/usuariosController');
const auth = require('../middlewares/auth');

router.get('/', auth, usuariosController.getAll);
router.get('/:id', auth, usuariosController.getById);
router.post('/', auth, usuariosController.create);
router.put('/:id', auth, usuariosController.update);
router.delete('/:id', auth, usuariosController.remove);

module.exports = router;
