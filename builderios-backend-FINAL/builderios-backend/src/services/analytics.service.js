const Goal     = require('../models/Goal');
const Task     = require('../models/Task');
const Habit    = require('../models/Habit');
const Decision = require('../models/Decision');

/**
 * Productivity Score Formula (0–100):
 *   taskCompletion   × 0.30
 *   habitConsistency × 0.30
 *   goalProgress     × 0.25
 *   decisionActivity × 0.15
 */

const getDateRange = (days) => {
  const end   = new Date();
  const start = new Date();
  start.setDate(start.getDate() - days);
  return { start, end };
};

const toDay = (d) => d.toISOString().slice(0, 10);

// ── Individual metric calculators ─────────────────────────────────────────

const calcTaskScore = async (userId, start) => {
  const [total, done] = await Promise.all([
    Task.countDocuments({ userId, createdAt: { $gte: start } }),
    Task.countDocuments({ userId, status: 'completed', updatedAt: { $gte: start } }),
  ]);
  return { total, done, score: total > 0 ? Math.round((done / total) * 100) : 0 };
};

const calcHabitScore = async (userId, days) => {
  const habits = await Habit.find({ userId, isArchived: false }).select('log currentStreak').lean();
  if (!habits.length) return { total: 0, avgStreak: 0, score: 0 };

  const startStr = toDay(new Date(Date.now() - days * 86400000));
  let totalSlots = 0, completedSlots = 0;

  habits.forEach((h) => {
    const relevant = h.log.filter((e) => e.date >= startStr);
    totalSlots     += days;
    completedSlots += relevant.filter((e) => e.done).length;
  });

  const avgStreak = Math.round(habits.reduce((s, h) => s + h.currentStreak, 0) / habits.length);
  const score     = totalSlots > 0 ? Math.round((completedSlots / totalSlots) * 100) : 0;
  return { total: habits.length, avgStreak, score };
};

const calcGoalScore = async (userId) => {
  const goals = await Goal.find({ userId }).select('progress status').lean();
  if (!goals.length) return { total: 0, active: 0, completed: 0, score: 0 };

  const active    = goals.filter((g) => g.status === 'active').length;
  const completed = goals.filter((g) => g.status === 'completed').length;
  const avgProg   = Math.round(goals.reduce((s, g) => s + g.progress, 0) / goals.length);
  return { total: goals.length, active, completed, score: avgProg };
};

const calcDecisionScore = async (userId, start) => {
  const count = await Decision.countDocuments({ userId, createdAt: { $gte: start } });
  // Score: 1 decision = 25pts, 2 = 50, 3 = 75, 4+ = 100
  const score = Math.min(100, count * 25);
  return { count, score };
};

// ── Weekly breakdown (last 7 days, one row per day) ───────────────────────
const calcWeeklyTrend = async (userId) => {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d     = new Date();
    d.setDate(d.getDate() - i);
    const key   = toDay(d);
    const start = new Date(d); start.setHours(0, 0, 0, 0);
    const end   = new Date(d); end.setHours(23, 59, 59, 999);

    const [tasksCompleted, habitCheckins] = await Promise.all([
      Task.countDocuments({ userId, status: 'completed', updatedAt: { $gte: start, $lte: end } }),
      Habit.countDocuments({ userId, 'log': { $elemMatch: { date: key, done: true } } }),
    ]);

    days.push({ date: key, label: d.toLocaleDateString('en-US', { weekday: 'short' }), tasksCompleted, habitCheckins });
  }
  return days;
};

// ── Main export ───────────────────────────────────────────────────────────
const computeAnalytics = async (userId) => {
  const { start: start7 }  = getDateRange(7);
  const { start: start30 } = getDateRange(30);

  const [task7, habit7, goal, decision7, trend, task30, habit30, decision30] = await Promise.all([
    calcTaskScore(userId, start7),
    calcHabitScore(userId, 7),
    calcGoalScore(userId),
    calcDecisionScore(userId, start7),
    calcWeeklyTrend(userId),
    calcTaskScore(userId, start30),
    calcHabitScore(userId, 30),
    calcDecisionScore(userId, start30),
  ]);

  // Composite score (7-day window)
  const productivityScore = Math.round(
    task7.score   * 0.30 +
    habit7.score  * 0.30 +
    goal.score    * 0.25 +
    decision7.score * 0.15
  );

  return {
    productivityScore,
    period: { days7: { task: task7, habit: habit7, decision: decision7 }, days30: { task: task30, habit: habit30, decision: decision30 } },
    goals: goal,
    trend,
  };
};

module.exports = { computeAnalytics };
