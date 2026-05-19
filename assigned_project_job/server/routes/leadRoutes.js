const express = require('express');
const { create, getAll, getStats, updateStatus, remove } = require('../controllers/leadController');
const { createLeadValidation, validate } = require('../validators/leadValidators');
const protect = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.get('/stats', getStats);
router.get('/', getAll);
router.post('/', createLeadValidation, validate, create);
router.patch('/:id', updateStatus);
router.delete('/:id', remove);

module.exports = router;
