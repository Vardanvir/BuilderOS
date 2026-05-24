const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    date: {
      type: String,      // 'YYYY-MM-DD' — one doc per user per day
      required: true,
    },
    activeMinutes:  { type: Number, default: 0 },
    focusSessions:  { type: Number, default: 0 },   // sessions >= 5 min
    distractions:   { type: Number, default: 0 },   // visibility-hidden events
    focusScore:     { type: Number, default: 0, min: 0, max: 100 },
    // Raw session log — trimmed to last 20 entries to cap doc size
    sessions: {
      type: [{
        startedAt: Date,
        endedAt:   Date,
        durationSeconds: Number,
        type: { type: String, enum: ['focus', 'idle'], default: 'focus' },
      }],
      default: [],
    },
  },
  { timestamps: true }
);

activitySchema.index({ userId: 1, date: 1 }, { unique: true });

// Focus score formula:
//   (focusSessions × 20) — (distractions × 5) + activeMinutes bonus, capped 0–100
activitySchema.methods.computeFocusScore = function () {
  const raw = Math.max(0,
    this.focusSessions * 20
    - this.distractions * 5
    + Math.min(20, Math.floor(this.activeMinutes / 10))
  );
  return Math.min(100, raw);
};

module.exports = mongoose.model('Activity', activitySchema);
