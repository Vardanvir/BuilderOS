const express = require('express');
const { body } = require('express-validator');
const { protect } = require('../middleware/auth');
const { validate } = require('../middleware/validate');
const { saveSession, getToday, getWeek } = require('../controllers/activity.controller');

const router = express.Router();
router.use(protect);

router.post('/session',
  [body('durationSeconds').isInt({ min: 1 }).withMessage('durationSeconds required'),
   body('distractionsInSession').optional().isInt({ min: 0 })],
  validate, saveSession
);
router.get('/today', getToday);
router.get('/week',  getWeek);

module.exports = router;
