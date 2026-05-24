const express = require('express');
const { body, param } = require('express-validator');
const { protect } = require('../middleware/auth');
const { validate } = require('../middleware/validate');
const {
  getGoals, getGoal, createGoal, updateGoal, updateProgress, deleteGoal,
} = require('../controllers/goal.controller');

const router = express.Router();
router.use(protect); // all goal routes require auth

const mongoId = (field) =>
  param(field).isMongoId().withMessage(`Invalid ${field}`);

const createRules = [
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 200 }),
  body('description').optional().isLength({ max: 1000 }),
  body('category').optional().isIn(['business','health','finance','learning','relationships','other']),
  body('priority').optional().isIn(['high','med','low']),
  body('deadline').optional({ nullable: true }).isISO8601().withMessage('Invalid date format'),
];

const updateRules = [
  mongoId('id'),
  body('title').optional().trim().notEmpty().isLength({ max: 200 }),
  body('description').optional().isLength({ max: 1000 }),
  body('category').optional().isIn(['business','health','finance','learning','relationships','other']),
  body('priority').optional().isIn(['high','med','low']),
  body('status').optional().isIn(['active','completed','paused']),
  body('progress').optional().isFloat({ min: 0, max: 100 }),
  body('deadline').optional({ nullable: true }).isISO8601(),
];

router.get('/',                                          getGoals);
router.get('/:id',        mongoId('id'), validate,       getGoal);
router.post('/',          createRules,   validate,       createGoal);
router.patch('/:id',      updateRules,   validate,       updateGoal);
router.patch('/:id/progress',
  [mongoId('id'), body('progress').isFloat({ min:0, max:100 })],
  validate, updateProgress
);
router.delete('/:id',     mongoId('id'), validate,       deleteGoal);

module.exports = router;
