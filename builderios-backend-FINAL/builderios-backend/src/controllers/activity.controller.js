const Activity = require('../models/Activity');

const toDay = () => new Date().toISOString().slice(0, 10);

// ── POST /api/activity/session — called when a focus session ends ──────────
const saveSession = async (req, res, next) => {
  try {
    const { durationSeconds, type = 'focus', distractionsInSession = 0 } = req.body;
    const date = toDay();
    const isFocusSession = durationSeconds >= 300; // >= 5 min counts

    const session = {
      startedAt: new Date(Date.now() - durationSeconds * 1000),
      endedAt:   new Date(),
      durationSeconds,
      type,
    };

    const activity = await Activity.findOneAndUpdate(
      { userId: req.user._id, date },
      {
        $inc: {
          activeMinutes:  Math.floor(durationSeconds / 60),
          focusSessions:  isFocusSession ? 1 : 0,
          distractions:   distractionsInSession,
        },
        $push: {
          sessions: {
            $each: [session],
            $slice: -20,          // keep last 20 sessions only
          },
        },
      },
      { upsert: true, new: true }
    );

    // Recompute focus score
    activity.focusScore = activity.computeFocusScore();
    await activity.save();

    res.status(201).json({ status: 'success', data: { activity } });
  } catch (err) { next(err); }
};

// ── GET /api/activity/today ────────────────────────────────────────────────
const getToday = async (req, res, next) => {
  try {
    const date = toDay();
    const activity = await Activity.findOne({ userId: req.user._id, date }).lean();
    res.json({
      status: 'success',
      data: {
        activity: activity || {
          date, activeMinutes: 0, focusSessions: 0, distractions: 0, focusScore: 0, sessions: [],
        },
      },
    });
  } catch (err) { next(err); }
};

// ── GET /api/activity/week — last 7 days summary ───────────────────────────
const getWeek = async (req, res, next) => {
  try {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      days.push(d.toISOString().slice(0, 10));
    }
    const records = await Activity.find({ userId: req.user._id, date: { $in: days } }).lean();
    const map = Object.fromEntries(records.map((r) => [r.date, r]));

    const week = days.map((date) => ({
      date,
      label: new Date(date + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'short' }),
      ...(map[date] || { activeMinutes: 0, focusSessions: 0, distractions: 0, focusScore: 0 }),
    }));

    res.json({ status: 'success', data: { week } });
  } catch (err) { next(err); }
};

module.exports = { saveSession, getToday, getWeek };
