const { verifyAccessToken } = require('../utils/jwt');
const AppError = require('../utils/AppError');
const User = require('../models/User');

// ── Protect: verify JWT and attach req.user ────────────────────────────────
const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return next(new AppError('No token provided. Please log in.', 401));
    }

    const token = authHeader.split(' ')[1];
    const decoded = verifyAccessToken(token);

    // Confirm user still exists (handles deleted accounts)
    const user = await User.findById(decoded.id).select('-passwordHash');
    if (!user || !user.isActive) {
      return next(new AppError('User no longer exists.', 401));
    }

    req.user = user;
    next();
  } catch (err) {
    next(err);
  }
};

// ── Plan guard: restrict routes by subscription tier ──────────────────────
const requirePlan = (...allowedPlans) => {
  const planHierarchy = { free: 0, pro: 1, team: 2 };

  return (req, res, next) => {
    const userLevel = planHierarchy[req.user.plan] ?? -1;
    const minRequired = Math.min(...allowedPlans.map((p) => planHierarchy[p] ?? 99));

    if (userLevel < minRequired) {
      return next(
        new AppError(
          `This feature requires a ${allowedPlans[0]} plan. Upgrade to access it.`,
          403
        )
      );
    }
    next();
  };
};

module.exports = { protect, requirePlan };
