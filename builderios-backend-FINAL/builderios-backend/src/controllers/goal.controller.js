const Goal = require('../models/Goal');
const AppError = require('../utils/AppError');

// ── GET /api/goals ─────────────────────────────────────────────────────────
const getGoals = async (req, res, next) => {
  try {
    const { status, category, sort = '-createdAt' } = req.query;
    const filter = { userId: req.user._id };
    if (status)   filter.status   = status;
    if (category) filter.category = category;

    const goals = await Goal.find(filter).sort(sort).lean();
    res.json({ status: 'success', data: { goals } });
  } catch (err) { next(err); }
};

// ── GET /api/goals/:id ─────────────────────────────────────────────────────
const getGoal = async (req, res, next) => {
  try {
    const goal = await Goal.findOne({ _id: req.params.id, userId: req.user._id });
    if (!goal) return next(new AppError('Goal not found', 404));
    res.json({ status: 'success', data: { goal } });
  } catch (err) { next(err); }
};

// ── POST /api/goals ────────────────────────────────────────────────────────
const createGoal = async (req, res, next) => {
  try {
    const { title, description, category, priority, deadline, milestones } = req.body;

    // Free plan: max 3 goals
    if (req.user.plan === 'free') {
      const count = await Goal.countDocuments({ userId: req.user._id, status: { $ne: 'completed' } });
      if (count >= 3) return next(new AppError('Free plan allows 3 active goals. Upgrade to Pro for unlimited.', 403));
    }

    const goal = await Goal.create({
      userId: req.user._id,
      title, description, category, priority,
      deadline: deadline || null,
      milestones: milestones || [],
    });

    res.status(201).json({ status: 'success', data: { goal } });
  } catch (err) { next(err); }
};

// ── PATCH /api/goals/:id ───────────────────────────────────────────────────
const updateGoal = async (req, res, next) => {
  try {
    const allowed = ['title', 'description', 'category', 'priority', 'status', 'progress', 'deadline', 'milestones'];
    const updates = Object.fromEntries(Object.entries(req.body).filter(([k]) => allowed.includes(k)));

    const goal = await Goal.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      updates,
      { new: true, runValidators: true }
    );
    if (!goal) return next(new AppError('Goal not found', 404));

    res.json({ status: 'success', data: { goal } });
  } catch (err) { next(err); }
};

// ── PATCH /api/goals/:id/progress ─────────────────────────────────────────
const updateProgress = async (req, res, next) => {
  try {
    const { progress } = req.body;
    if (progress === undefined) return next(new AppError('progress is required', 422));

    const goal = await Goal.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      { progress: Math.min(100, Math.max(0, Number(progress))) },
      { new: true, runValidators: true }
    );
    if (!goal) return next(new AppError('Goal not found', 404));
    res.json({ status: 'success', data: { goal } });
  } catch (err) { next(err); }
};

// ── DELETE /api/goals/:id ──────────────────────────────────────────────────
const deleteGoal = async (req, res, next) => {
  try {
    const goal = await Goal.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!goal) return next(new AppError('Goal not found', 404));
    res.json({ status: 'success', data: null });
  } catch (err) { next(err); }
};

module.exports = { getGoals, getGoal, createGoal, updateGoal, updateProgress, deleteGoal };
