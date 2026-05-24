const express = require('express');
const { body } = require('express-validator');
const { protect } = require('../middleware/auth');
const { validate } = require('../middleware/validate');
const User = require('../models/User');
const AppError = require('../utils/AppError');

const router = express.Router();
router.use(protect);

// GET /api/user/me — already handled by /api/auth/me, alias here
router.get('/me', (req, res) => res.json({ status: 'success', data: { user: req.user } }));

// PUT /api/user/profile
router.put('/profile',
  [body('name').optional().trim().notEmpty().isLength({ max: 80 }),
   body('timezone').optional().isString().isLength({ max: 60 })],
  validate,
  async (req, res, next) => {
    try {
      const { name, timezone } = req.body;
      const updates = {};
      if (name)     updates.name = name;
      if (timezone) updates.timezone = timezone;
      const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true });
      res.json({ status: 'success', data: { user } });
    } catch (err) { next(err); }
  }
);

// PUT /api/user/password
router.put('/password',
  [body('currentPassword').notEmpty(),
   body('newPassword').isLength({ min: 8 }).matches(/\d/)],
  validate,
  async (req, res, next) => {
    try {
      const { currentPassword, newPassword } = req.body;
      const user = await User.findById(req.user._id).select('+passwordHash');
      if (!(await user.comparePassword(currentPassword)))
        return next(new AppError('Current password is incorrect', 401));
      const bcrypt = require('bcryptjs');
      user.passwordHash = await bcrypt.hash(newPassword, 12);
      await user.save();
      res.json({ status: 'success', message: 'Password updated' });
    } catch (err) { next(err); }
  }
);

module.exports = router;
