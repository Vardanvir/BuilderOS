const Task = require('../models/Task');
const Goal = require('../models/Goal');
const AppError = require('../utils/AppError');

const getTasks = async (req, res, next) => {
  try {
    const { status, priority, goalId, sort = '-createdAt' } = req.query;
    const filter = { userId: req.user._id };
    if (status)   filter.status   = status;
    if (priority) filter.priority = priority;
    if (goalId)   filter.goalId   = goalId === 'none' ? null : goalId;

    const tasks = await Task.find(filter)
      .sort(sort)
      .populate('goalId', 'title category')
      .lean();

    res.json({ status: 'success', data: { tasks } });
  } catch (err) { next(err); }
};

const getTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, userId: req.user._id })
      .populate('goalId', 'title category');
    if (!task) return next(new AppError('Task not found', 404));
    res.json({ status: 'success', data: { task } });
  } catch (err) { next(err); }
};

const createTask = async (req, res, next) => {
  try {
    // Free plan: max 10 active tasks
    if (req.user.plan === 'free') {
      const count = await Task.countDocuments({ userId: req.user._id, status: { $ne: 'completed' } });
      if (count >= 10) return next(new AppError('Free plan allows 10 active tasks. Upgrade to Pro for unlimited.', 403));
    }

    const { title, description, priority, status, dueDate, goalId } = req.body;

    // Validate goalId belongs to this user
    if (goalId) {
      const goal = await Goal.findOne({ _id: goalId, userId: req.user._id });
      if (!goal) return next(new AppError('Goal not found', 404));
    }

    const task = await Task.create({
      userId: req.user._id,
      title, description, priority, status,
      dueDate: dueDate || null,
      goalId: goalId || null,
    });

    const populated = await task.populate('goalId', 'title category');
    res.status(201).json({ status: 'success', data: { task: populated } });
  } catch (err) { next(err); }
};

const updateTask = async (req, res, next) => {
  try {
    const allowed = ['title', 'description', 'priority', 'status', 'dueDate', 'goalId'];
    const updates = Object.fromEntries(
      Object.entries(req.body).filter(([k]) => allowed.includes(k))
    );

    // Handle null goalId explicitly
    if ('goalId' in req.body && !req.body.goalId) updates.goalId = null;

    if (updates.goalId) {
      const goal = await Goal.findOne({ _id: updates.goalId, userId: req.user._id });
      if (!goal) return next(new AppError('Goal not found', 404));
    }

    // completedAt handled by pre-save hook — need findOne + save for it to fire
    const task = await Task.findOne({ _id: req.params.id, userId: req.user._id });
    if (!task) return next(new AppError('Task not found', 404));

    Object.assign(task, updates);
    await task.save();
    await task.populate('goalId', 'title category');

    res.json({ status: 'success', data: { task } });
  } catch (err) { next(err); }
};

const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!task) return next(new AppError('Task not found', 404));
    res.json({ status: 'success', data: null });
  } catch (err) { next(err); }
};

module.exports = { getTasks, getTask, createTask, updateTask, deleteTask };
