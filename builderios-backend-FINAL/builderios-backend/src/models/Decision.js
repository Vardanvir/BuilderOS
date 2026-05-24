const mongoose = require('mongoose');

const decisionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    problem: {
      type: String,
      required: [true, 'Problem statement is required'],
      trim: true,
      maxlength: [2000, 'Problem cannot exceed 2000 characters'],
    },
    context: {
      type: String,
      trim: true,
      maxlength: [1000, ''],
      default: '',
    },
    // AI-generated output
    result: {
      recommendation: { type: String, default: '' },
      reasoning:      { type: String, default: '' },
      riskLevel:      { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
      actionSteps:    { type: [String], default: [] },
    },
    // User feedback after the fact
    outcome: {
      type: String,
      enum: ['pending', 'worked', 'partially', 'didnt_work'],
      default: 'pending',
    },
    isSaved: { type: Boolean, default: true },
  },
  { timestamps: true }
);

decisionSchema.index({ userId: 1, createdAt: -1 });

module.exports = mongoose.model('Decision', decisionSchema);
