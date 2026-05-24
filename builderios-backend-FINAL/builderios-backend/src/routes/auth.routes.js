const express = require('express');
const { body } = require('express-validator');
const { signup, login, refresh, logout, getMe } = require('../controllers/auth.controller');
const { protect } = require('../middleware/auth');
const { validate } = require('../middleware/validate');

const router = express.Router();

// ── Validation chains ──────────────────────────────────────────────────────
const signupRules = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 80 }),
  body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('password')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters')
    .matches(/\d/)
    .withMessage('Password must contain at least one number'),
];

const loginRules = [
  body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required'),
];

// ── Routes ─────────────────────────────────────────────────────────────────
router.post('/signup',  signupRules, validate, signup);
router.post('/login',   loginRules,  validate, login);
router.post('/refresh', refresh);
router.post('/logout',  logout);
router.get('/me',       protect, getMe);

module.exports = router;
