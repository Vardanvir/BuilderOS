const express = require('express');
const { body, param } = require('express-validator');
const { protect } = require('../middleware/auth');
const { validate } = require('../middleware/validate');
const { analyze, getHistory, updateOutcome, deleteDecision } = require('../controllers/decision.controller');

const router = express.Router();
router.use(protect);

router.post('/analyze',
  [body('problem').trim().notEmpty().withMessage('Problem is required').isLength({ max: 2000 }),
   body('context').optional().isLength({ max: 1000 })],
  validate, analyze
);

router.get('/', getHistory);

router.patch('/:id/outcome',
  [param('id').isMongoId(),
   body('outcome').isIn(['pending','worked','partially','didnt_work'])],
  validate, updateOutcome
);

router.delete('/:id', param('id').isMongoId(), validate, deleteDecision);

module.exports = router;
