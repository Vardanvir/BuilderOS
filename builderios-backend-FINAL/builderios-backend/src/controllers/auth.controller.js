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

// ── POST /api/auth/forgot-password ────────────────────────────────────────
const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email: email.toLowerCase() });

    // Always return success even if email not found (security best practice)
    if (!user) {
      return res.json({ status: 'success', message: 'If this email exists, a reset link has been sent.' });
    }

    // Generate reset token
    const resetToken = require('crypto').randomBytes(32).toString('hex');
    const resetExpires = new Date(Date.now() + 3600000); // 1 hour

    // Save token to user
    user.resetPasswordToken = resetToken;
    user.resetPasswordExpires = resetExpires;
    await user.save();

    // Send email
    const { Resend } = require('resend');
    const resend = new Resend(process.env.RESEND_API_KEY);

    const resetUrl = `${process.env.CLIENT_URL}/reset-password?token=${resetToken}`;

    await resend.emails.send({
      from: 'BuilderOS <onboarding@resend.dev>',
      to: user.email,
      subject: 'Reset your BuilderOS password',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 500px; margin: 0 auto;">
          <h2 style="color: #00cfff;">Reset your password</h2>
          <p>Hi ${user.name},</p>
          <p>You requested to reset your BuilderOS password. Click the button below:</p>
          <a href="${resetUrl}" style="display: inline-block; background: #00cfff; color: #000; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: bold; margin: 16px 0;">
            Reset Password
          </a>
          <p style="color: #888; font-size: 12px;">This link expires in 1 hour. If you didn't request this, ignore this email.</p>
        </div>
      `,
    });

    res.json({ status: 'success', message: 'If this email exists, a reset link has been sent.' });
  } catch (err) { next(err); }
};

// ── POST /api/auth/reset-password ─────────────────────────────────────────
const resetPassword = async (req, res, next) => {
  try {
    const { token, password } = req.body;
    const bcrypt = require('bcryptjs');

    const user = await User.findOne({
      resetPasswordToken: token,
      resetPasswordExpires: { $gt: new Date() },
    });

    if (!user) return next(new AppError('Invalid or expired reset token', 400));

    user.passwordHash = await bcrypt.hash(password, 12);
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    res.json({ status: 'success', message: 'Password reset successful. You can now log in.' });
  } catch (err) { next(err); }
};

module.exports = { signup, login, refresh, logout, getMe };
