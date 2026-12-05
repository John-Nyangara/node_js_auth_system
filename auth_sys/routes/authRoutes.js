const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Render the authentication portal
router.get('/', authController.getAuthPage);

// Handle form POST actions
router.post('/register', authController.register);
router.post('/login', authController.login);

module.exports = router;