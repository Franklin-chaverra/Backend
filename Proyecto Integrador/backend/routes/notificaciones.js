const express = require('express');
const router = express.Router();
const controller = require('../controllers/notificacionesController');
const auth = require('../middlewares/auth');

router.get('/', auth, controller.getAll);

module.exports = router;
