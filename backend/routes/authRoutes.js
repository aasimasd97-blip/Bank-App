const express = require('express');
const {
  validateRegister,
  validateLogin,
  handleValidationErrors
} = require('../middleware/validation');
const { loginLimiter } = require('../middleware/rateLimiter');
const { auth } = require('../middleware/authMiddleware');
const authController = require('../controllers/authController');

const router = express.Router();

router.post(
  '/register',
  validateRegister,
  handleValidationErrors,
  authController.register
);

router.post(
  '/login',
  loginLimiter,
  validateLogin,
  handleValidationErrors,
  authController.login
);

router.get('/current-user', auth, authController.getCurrentUser);

module.exports = router;
