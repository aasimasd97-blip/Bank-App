const AuthService = require('../services/AuthService');
const AccountService = require('../services/AccountService');

// 🔐 REGISTER
const register = async (req, res, next) => {
  try {
    let { name, email, password } = req.body;

    // ✅ VALIDATION
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    // ✅ normalize email
    email = email.toLowerCase();

    const result = await AuthService.register({ name, email, password });

    // ✅ FIX: use _id instead of id
    await AccountService.createAccount({
      userId: result.user._id,
      type: 'SAVINGS'
    });

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: {
        user: result.user,
        token: result.token
      }
    });

  } catch (error) {
    next(error);
  }
};

// 🔐 LOGIN
const login = async (req, res, next) => {
  try {
    let { email, password } = req.body;

    // ✅ VALIDATION
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required'
      });
    }

    // ✅ normalize email
    email = email.toLowerCase();

    const result = await AuthService.login({ email, password });

    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: {
        user: result.user,
        token: result.token
      }
    });

  } catch (error) {
    next(error);
  }
};

// 👤 CURRENT USER
const getCurrentUser = async (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized"
      });
    }

    res.status(200).json({
      success: true,
      data: {
        user: {
          id: req.user._id,
          name: req.user.name,
          email: req.user.email,
          role: req.user.role
        }
      }
    });

  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login,
  getCurrentUser
};