const express = require('express');
const { body, param } = require('express-validator');
const { protect } = require('../middleware/auth');
const { validate } = require('../middleware/validate');
const { getTasks, getTask, createTask, updateTask, deleteTask } = require('../controllers/task.controller');

const router = express.Router();
router.use(protect);

const mongoId = (field) => param(field).isMongoId().withMessage(`Invalid ${field}`);

const createRules = [
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 200 }),
  body('description').optional().isLength({ max: 1000 }),
  body('priority').optional().isIn(['low', 'medium', 'high']),
  body('status').optional().isIn(['todo', 'in_progress', 'completed']),
  body('dueDate').optional({ nullable: true }).isISO8601().withMessage('Invalid date'),
  body('goalId').optional({ nullable: true }).isMongoId().withMessage('Invalid goalId'),
];

const updateRules = [
  mongoId('id'),
  ...createRules,
];

router.get('/',                                  getTasks);
router.get('/:id',   mongoId('id'), validate,    getTask);
router.post('/',     createRules,   validate,    createTask);
router.patch('/:id', updateRules,   validate,    updateTask);
router.delete('/:id',mongoId('id'), validate,    deleteTask);

module.exports = router;
