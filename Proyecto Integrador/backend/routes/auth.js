const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const authController = require('../controllers/authController');

router.post('/login', [
  body('email').isEmail(),
  body('password').isLength({ min: 4 })
], authController.login);

router.post('/register', [
  body('nombre').notEmpty(),
  body('apellido').notEmpty(),
  body('email').isEmail(),
  body('password').isLength({ min: 6 })
], authController.register);

module.exports = router;
