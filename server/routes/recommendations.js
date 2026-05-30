const express = require('express');
const router = express.Router();
const { getRecommendations, getSimilarCourses } = require('../controllers/recommendationController');
const { protect } = require('../middleware/auth');

router.get('/', protect, getRecommendations);
router.get('/similar/:courseId', getSimilarCourses);

module.exports = router;