const express = require('express');
const router = express.Router();
const { updateProgress, getProgress } = require('../controllers/progressController');
const { protect } = require('../middleware/auth');

router.put('/:courseId/lesson', protect, updateProgress);
router.get('/:courseId', protect, getProgress);

module.exports = router;