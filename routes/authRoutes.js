const express = require('express');
const router = express.Router();
const { register, login,logout } = require('../controllers/authController'); 
const { validateRegistration } = require('../middleware/authValidation');


router.post('/register', validateRegistration, register);


router.post('/login', login);
router.post('/logout',logout)
module.exports = router;