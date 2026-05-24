const express = require('express');
const { body, param } = require('express-validator');
const { protect } = require('../middleware/auth');
const { validate } = require('../middleware/validate');
const { getHabits, createHabit, updateHabit, deleteHabit, checkIn } = require('../controllers/habit.controller');

const router = express.Router();
router.use(protect);

const mongoId = (f) => param(f).isMongoId().withMessage(`Invalid ${f}`);

const createRules = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 100 }),
  body('description').optional().isLength({ max: 500 }),
  body('category').optional().isIn(['health','work','learning','mindset','fitness','other']),
  body('frequency').optional().isIn(['daily','weekdays','weekends']),
  body('targetDays').optional().isInt({ min: 1, max: 365 }),
  body('goalId').optional({ nullable: true }).isMongoId(),
];

router.get('/',                                   getHabits);
router.post('/',          createRules, validate,  createHabit);
router.patch('/:id',      [mongoId('id'), ...createRules], validate, updateHabit);
router.delete('/:id',     mongoId('id'), validate, deleteHabit);
router.post('/:id/checkin', mongoId('id'), validate, checkIn);

module.exports = router;
