const Decision    = require('../models/Decision');
const AppError    = require('../utils/AppError');
const { analyzeDecision } = require('../services/ai.service');

// ── POST /api/decisions/analyze ────────────────────────────────────────────
const analyze = async (req, res, next) => {
  try {
    const { problem, context = '', save = true } = req.body;

    const result = await analyzeDecision(problem, context);

    // Persist to history (skip if caller passes save:false)
    let decision = null;
    if (save) {
      decision = await Decision.create({
        userId: req.user._id,
        problem,
        context,
        result,
      });
    }

    res.status(201).json({
      status: 'success',
      data: { decision: decision || { problem, context, result } },
    });
  } catch (err) { next(err); }
};

// ── GET /api/decisions ─────────────────────────────────────────────────────
const getHistory = async (req, res, next) => {
  try {
    const decisions = await Decision.find({ userId: req.user._id })
      .sort('-createdAt')
      .limit(50)
      .lean();
    res.json({ status: 'success', data: { decisions } });
  } catch (err) { next(err); }
};

// ── PATCH /api/decisions/:id/outcome ──────────────────────────────────────
const updateOutcome = async (req, res, next) => {
  try {
    const { outcome } = req.body;
    const decision = await Decision.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      { outcome },
      { new: true, runValidators: true }
    );
    if (!decision) return next(new AppError('Decision not found', 404));
    res.json({ status: 'success', data: { decision } });
  } catch (err) { next(err); }
};

// ── DELETE /api/decisions/:id ──────────────────────────────────────────────
const deleteDecision = async (req, res, next) => {
  try {
    const d = await Decision.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!d) return next(new AppError('Decision not found', 404));
    res.json({ status: 'success', data: null });
  } catch (err) { next(err); }
};

module.exports = { analyze, getHistory, updateOutcome, deleteDecision };
