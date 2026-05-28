const express = require('express');
const router = express.Router();
const perfilesController = require('../controllers/perfilesController');
const auth = require('../middlewares/auth');

router.get('/', auth, perfilesController.getAll);
router.post('/', auth, perfilesController.create);
router.put('/:id', auth, perfilesController.update);
router.delete('/:id', auth, perfilesController.remove);

module.exports = router;
