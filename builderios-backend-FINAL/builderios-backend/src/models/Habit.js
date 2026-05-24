const mongoose = require('mongoose');

const logEntrySchema = new mongoose.Schema(
  {
    date: { type: String, required: true }, // 'YYYY-MM-DD' — easy grouping, no tz issues
    done: { type: Boolean, default: false },
  },
  { _id: false }
);

const habitSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    goalId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Goal',
      default: null,
    },
    name: {
      type: String,
      required: [true, 'Habit name is required'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    description: { type: String, trim: true, maxlength: 500, default: '' },
    category: {
      type: String,
      enum: ['health', 'work', 'learning', 'mindset', 'fitness', 'other'],
      default: 'other',
    },
    frequency: {
      type: String,
      enum: ['daily', 'weekdays', 'weekends'],
      default: 'daily',
    },
    targetDays:     { type: Number, default: 30, min: 1, max: 365 },
    currentStreak:  { type: Number, default: 0 },
    longestStreak:  { type: Number, default: 0 },
    // Keep only last 90 days of log to cap document size
    log: { type: [logEntrySchema], default: [] },
    isArchived: { type: Boolean, default: false },
  },
  { timestamps: true }
);

habitSchema.index({ userId: 1, isArchived: 1 });

// ── Streak computation helper ──────────────────────────────────────────────
habitSchema.methods.computeStreak = function () {
  const today = new Date().toISOString().slice(0, 10);
  const done  = new Set(this.log.filter((e) => e.done).map((e) => e.date));

  let streak = 0;
  const cursor = new Date();
  // Allow today not yet checked — start from yesterday if today not in log
  if (!done.has(today)) cursor.setDate(cursor.getDate() - 1);

  while (true) {
    const key = cursor.toISOString().slice(0, 10);
    if (!done.has(key)) break;
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
};

// Trim log to last 90 days before save
habitSchema.pre('save', function (next) {
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - 90);
  const cutoffStr = cutoff.toISOString().slice(0, 10);
  this.log = this.log.filter((e) => e.date >= cutoffStr);
  next();
});

module.exports = mongoose.model('Habit', habitSchema);
