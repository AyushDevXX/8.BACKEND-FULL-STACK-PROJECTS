const express = require('express');
const router = express.Router();
const { signupValidation, loginValidation } = require('../Middlewares/AuthValidation');
const { signup, login} = require('../controllers/AuthController');


router.post("/signup", signupValidation, signup);
router.post("/login", loginValidation, login);

module.exports = router;