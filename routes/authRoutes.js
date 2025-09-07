const express = require('express');
const router = express.Router();
const { register } = require('../controllers/authController');
const { validateRegistration } = require('../middleware/authValidation');

// The middleware runs before the controller function
router.post('/register', validateRegistration, register);

// Other auth routes...
router.post('/login', login);

module.exports = router;