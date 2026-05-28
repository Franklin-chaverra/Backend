const express = require('express');
const router = express.Router();
const controller = require('../controllers/publicacionesController');
const auth = require('../middlewares/auth');

router.get('/publicaciones', auth, controller.getAll);
router.post('/publicaciones', auth, controller.create);

module.exports = router;
