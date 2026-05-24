/**
 * Demo seed script — creates a demo account with sample data.
 * Run: node src/seed/demo.js
 *
 * Creates: demo@builderios.com / Demo1234
 * Populates: 4 goals, 6 tasks, 4 habits, 2 decisions
 */
require('../config');
const mongoose = require('mongoose');
const bcrypt   = require('bcryptjs');
const User     = require('../models/User');
const Goal     = require('../models/Goal');
const Task     = require('../models/Task');
const Habit    = require('../models/Habit');
const Decision = require('../models/Decision');

const DEMO_EMAIL = 'demo@builderios.com';
const DEMO_PASS  = 'Demo1234';

const toDay = (offset = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toISOString().slice(0, 10);
};

const buildLog = (streak) => {
  const log = [];
  for (let i = streak - 1; i >= 0; i--) {
    log.push({ date: toDay(-i), done: true });
  }
  return log;
};

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB');

  // Wipe existing demo data
  const existing = await User.findOne({ email: DEMO_EMAIL });
  if (existing) {
    await Promise.all([
      Goal.deleteMany({ userId: existing._id }),
      Task.deleteMany({ userId: existing._id }),
      Habit.deleteMany({ userId: existing._id }),
      Decision.deleteMany({ userId: existing._id }),
    ]);
    await User.deleteOne({ _id: existing._id });
    console.log('Cleared existing demo data');
  }

  // Create user
  const passwordHash = await bcrypt.hash(DEMO_PASS, 12);
  const user = await User.create({ name: 'Alex Chen', email: DEMO_EMAIL, passwordHash, plan: 'pro' });

  // Goals
  const goals = await Goal.insertMany([
    { userId: user._id, title: 'Launch SaaS Product', category: 'business', priority: 'high', progress: 65, status: 'active', deadline: new Date('2025-12-31'), milestones: [{ title: 'Build MVP', done: true }, { title: 'Get 100 users', done: false }] },
    { userId: user._id, title: 'Fitness & Health',    category: 'health',   priority: 'med',  progress: 78, status: 'active' },
    { userId: user._id, title: 'Read 24 Books',       category: 'learning', priority: 'med',  progress: 42, status: 'active', deadline: new Date('2025-12-31') },
    { userId: user._id, title: 'Financial Freedom',   category: 'finance',  priority: 'high', progress: 30, status: 'active', deadline: new Date('2027-01-01') },
  ]);

  // Tasks
  await Task.insertMany([
    { userId: user._id, goalId: goals[0]._id, title: 'Write product spec doc',       priority: 'high',   status: 'in_progress', estimatedMins: 120 },
    { userId: user._id, goalId: goals[0]._id, title: 'Design onboarding flow',       priority: 'high',   status: 'todo',        estimatedMins: 180 },
    { userId: user._id, goalId: goals[0]._id, title: 'Reply to investor email',      priority: 'medium', status: 'todo',        estimatedMins: 15,  dueDate: new Date() },
    { userId: user._id, goalId: goals[0]._id, title: 'Fix auth bug in API',          priority: 'high',   status: 'completed',   estimatedMins: 60,  completedAt: new Date() },
    { userId: user._id, goalId: goals[2]._id, title: 'Finish "Zero to One"',         priority: 'low',    status: 'in_progress', estimatedMins: 90 },
    { userId: user._id,                        title: 'Update LinkedIn profile',      priority: 'low',    status: 'todo',        estimatedMins: 30 },
  ]);

  // Habits
  await Habit.insertMany([
    { userId: user._id, goalId: goals[1]._id, name: 'Morning Exercise',  category: 'fitness',  frequency: 'daily',    targetDays: 30, currentStreak: 8,  longestStreak: 14, log: buildLog(8) },
    { userId: user._id,                        name: 'Deep Work (2h)',    category: 'work',     frequency: 'weekdays', targetDays: 30, currentStreak: 12, longestStreak: 21, log: buildLog(12) },
    { userId: user._id, goalId: goals[2]._id, name: 'Read 30 min',       category: 'learning', frequency: 'daily',    targetDays: 30, currentStreak: 21, longestStreak: 21, log: buildLog(21) },
    { userId: user._id,                        name: 'Gratitude Journal', category: 'mindset',  frequency: 'daily',    targetDays: 30, currentStreak: 5,  longestStreak: 15, log: buildLog(5) },
  ]);

  // Decisions
  await Decision.insertMany([
    {
      userId: user._id,
      problem: 'Should I quit my job to focus on my startup full-time?',
      context: 'Have 6 months of runway, growing user base, but company is offering a raise.',
      result: {
        recommendation: 'Validate the core assumption before committing resources.',
        reasoning: 'With 6 months of runway and a growing user base, a structured 60-day experiment — reducing to part-time if possible — would let you validate before a fully irreversible commitment.',
        riskLevel: 'high',
        actionSteps: ['Set a go/no-go metric (MRR target) for 60 days', 'Negotiate part-time or leave of absence', 'Build 9-month runway before going full-time', 'Get 5 paying customers first'],
      },
      outcome: 'pending',
    },
    {
      userId: user._id,
      problem: 'Should I raise a seed round now or bootstrap longer?',
      context: 'Product-market fit signals are early. Have 3 active paying customers.',
      result: {
        recommendation: 'Bootstrap to 10 paying customers before raising.',
        reasoning: '3 customers is a start but not a fundable signal for most seed investors. Reaching 10 gives you a stronger narrative and better valuation leverage.',
        riskLevel: 'medium',
        actionSteps: ['Target 10 paying customers as your fundraising milestone', 'Build relationships with 5 target investors now, not later', 'Optimize for retention first — churn kills fundraises', 'Keep burn minimal — extend runway to 12+ months'],
      },
      outcome: 'pending',
    },
  ]);

  console.log(`\n✓ Demo account created`);
  console.log(`  Email:    ${DEMO_EMAIL}`);
  console.log(`  Password: ${DEMO_PASS}`);
  console.log(`  Plan:     Pro\n`);
  await mongoose.disconnect();
}

seed().catch((err) => { console.error(err); process.exit(1); });
