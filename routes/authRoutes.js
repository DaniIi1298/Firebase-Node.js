const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Registro
router.get('/register', authController.getRegister);
router.post('/register', authController.postRegister);

// Login
router.get('/login', authController.getLogin);
router.post('/login', authController.postLogin);

// Home
router.get('/home', authController.getHome);

// Logout
router.get('/logout', authController.getLogout);

module.exports = router;
