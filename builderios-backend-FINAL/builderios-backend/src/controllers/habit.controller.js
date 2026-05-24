const Habit  = require('../models/Habit');
const Goal   = require('../models/Goal');
const AppError = require('../utils/AppError');

const toDay = () => new Date().toISOString().slice(0, 10);

// ── GET /api/habits ────────────────────────────────────────────────────────
const getHabits = async (req, res, next) => {
  try {
    const filter = { userId: req.user._id, isArchived: false };
    const habits = await Habit.find(filter)
      .populate('goalId', 'title category')
      .sort('-createdAt')
      .lean();

    // Attach completedToday flag
    const today = toDay();
    const enriched = habits.map((h) => ({
      ...h,
      completedToday: h.log.some((e) => e.date === today && e.done),
    }));

    res.json({ status: 'success', data: { habits: enriched } });
  } catch (err) { next(err); }
};

// ── POST /api/habits ───────────────────────────────────────────────────────
const createHabit = async (req, res, next) => {
  try {
    if (req.user.plan === 'free') {
      const count = await Habit.countDocuments({ userId: req.user._id, isArchived: false });
      if (count >= 5) return next(new AppError('Free plan allows 5 habits. Upgrade to Pro for unlimited.', 403));
    }

    const { name, description, category, frequency, targetDays, goalId } = req.body;

    if (goalId) {
      const goal = await Goal.findOne({ _id: goalId, userId: req.user._id });
      if (!goal) return next(new AppError('Goal not found', 404));
    }

    const habit = await Habit.create({
      userId: req.user._id,
      name, description, category, frequency,
      targetDays: targetDays || 30,
      goalId: goalId || null,
    });

    res.status(201).json({ status: 'success', data: { habit } });
  } catch (err) { next(err); }
};

// ── PATCH /api/habits/:id ──────────────────────────────────────────────────
const updateHabit = async (req, res, next) => {
  try {
    const allowed = ['name', 'description', 'category', 'frequency', 'targetDays', 'goalId', 'isArchived'];
    const updates = Object.fromEntries(
      Object.entries(req.body).filter(([k]) => allowed.includes(k))
    );
    if ('goalId' in req.body && !req.body.goalId) updates.goalId = null;

    const habit = await Habit.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      updates,
      { new: true, runValidators: true }
    ).populate('goalId', 'title category');

    if (!habit) return next(new AppError('Habit not found', 404));
    res.json({ status: 'success', data: { habit } });
  } catch (err) { next(err); }
};

// ── DELETE /api/habits/:id ─────────────────────────────────────────────────
const deleteHabit = async (req, res, next) => {
  try {
    const habit = await Habit.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!habit) return next(new AppError('Habit not found', 404));
    res.json({ status: 'success', data: null });
  } catch (err) { next(err); }
};

// ── POST /api/habits/:id/checkin ───────────────────────────────────────────
const checkIn = async (req, res, next) => {
  try {
    const today = toDay();
    const habit = await Habit.findOne({ _id: req.params.id, userId: req.user._id });
    if (!habit) return next(new AppError('Habit not found', 404));

    const existing = habit.log.find((e) => e.date === today);

    if (existing) {
      // Toggle
      existing.done = !existing.done;
    } else {
      habit.log.push({ date: today, done: true });
    }

    // Recompute streak
    const streak = habit.computeStreak();
    habit.currentStreak = streak;
    if (streak > habit.longestStreak) habit.longestStreak = streak;

    await habit.save();

    res.json({
      status: 'success',
      data: {
        habit: {
          ...habit.toObject(),
          completedToday: habit.log.find((e) => e.date === today)?.done ?? false,
        },
      },
    });
  } catch (err) { next(err); }
};

module.exports = { getHabits, createHabit, updateHabit, deleteHabit, checkIn };
