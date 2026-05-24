const bcrypt = require('bcryptjs');
const User = require('../models/User');
const AppError = require('../utils/AppError');
const { issueTokenPair, verifyRefreshToken } = require('../utils/jwt');

const SALT_ROUNDS = 12;

// ── POST /api/auth/signup ──────────────────────────────────────────────────
const signup = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) return next(new AppError('Email already in use', 409));

    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

    const user = await User.create({ name, email, passwordHash });
    const { accessToken, refreshToken } = issueTokenPair(user);

    setRefreshCookie(res, refreshToken);

    res.status(201).json({
      status: 'success',
      data: { user: user.toSafeObject(), accessToken },
    });
  } catch (err) {
    next(err);
  }
};

// ── POST /api/auth/login ───────────────────────────────────────────────────
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findByEmail(email);
    if (!user || !(await user.comparePassword(password))) {
      return next(new AppError('Invalid email or password', 401));
    }

    if (!user.isActive) {
      return next(new AppError('Account is deactivated. Contact support.', 403));
    }

    const { accessToken, refreshToken } = issueTokenPair(user);
    setRefreshCookie(res, refreshToken);

    res.status(200).json({
      status: 'success',
      data: { user: user.toSafeObject(), accessToken },
    });
  } catch (err) {
    next(err);
  }
};

// ── POST /api/auth/refresh ─────────────────────────────────────────────────
const refresh = async (req, res, next) => {
  try {
    const token = req.cookies?.refreshToken;
    if (!token) return next(new AppError('No refresh token', 401));

    const decoded = verifyRefreshToken(token);
    const user = await User.findById(decoded.id);
    if (!user || !user.isActive) {
      return next(new AppError('User not found', 401));
    }

    const { accessToken, refreshToken: newRefresh } = issueTokenPair(user);
    setRefreshCookie(res, newRefresh);

    res.status(200).json({
      status: 'success',
      data: { accessToken },
    });
  } catch (err) {
    next(err);
  }
};

// ── POST /api/auth/logout ──────────────────────────────────────────────────
const logout = (req, res) => {
  res.clearCookie('refreshToken', cookieOptions());
  res.status(200).json({ status: 'success', message: 'Logged out' });
};

// ── GET /api/auth/me ───────────────────────────────────────────────────────
const getMe = async (req, res, next) => {
  try {
    // req.user is already attached by protect middleware
    res.status(200).json({
      status: 'success',
      data: { user: req.user },
    });
  } catch (err) {
    next(err);
  }
};

// ── Helpers ────────────────────────────────────────────────────────────────
const cookieOptions = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: process.env.NODE_ENV === 'production' ? 'strict' : 'lax',
  maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days in ms
});

const setRefreshCookie = (res, token) => {
  res.cookie('refreshToken', token, cookieOptions());
};

module.exports = { signup, login, refresh, logout, getMe };
