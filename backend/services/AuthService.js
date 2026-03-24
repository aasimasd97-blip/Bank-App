const User = require('../models/User');
const { generateToken } = require('../utils/tokenUtils');
const AppError = require('../utils/AppError');

class AuthService {
  static async register({ name, email, password }) {
    console.log('[AuthService.register] incoming:', { email, password: password ? '****' : '' });

    email = email?.trim().toLowerCase();

    // Check if user already exists
    let user = await User.findOne({ email });
    if (user) {
      throw new AppError('User already exists with this email', 400);
    }

    // Create new user (password hashing handled in User model pre-save)
    user = await User.create({
      name,
      email,
      password
    });

    // Generate token
    const token = generateToken(user._id);

    return {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      },
      token
    };
  }

  static async login({ email, password }) {
    console.log('[AuthService.login] incoming:', { email, password: password ? '****' : '' });

    if (!email || !password) {
      throw new AppError('Please provide email and password', 400);
    }

    email = email.trim().toLowerCase();

    const user = await User.findOne({ email }).select('+password');
    console.log('[AuthService.login] user found:', !!user, user ? user.email : null);

    if (!user) {
      throw new AppError('Invalid credentials', 401);
    }

    const isPasswordMatch = await user.matchPassword(password);
    console.log('[AuthService.login] bcrypt compare result:', isPasswordMatch);

    if (!isPasswordMatch) {
      throw new AppError('Invalid credentials', 401);
    }

    const token = generateToken(user._id);

    return {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      },
      token
    };
  }
}

module.exports = AuthService;
