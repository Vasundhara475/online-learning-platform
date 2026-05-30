const express = require('express');
const router = express.Router();
const { enrollCourse, getMyEnrollments, checkEnrollment } = require('../controllers/enrollmentController');
const { protect } = require('../middleware/auth');

router.post('/:courseId', protect, enrollCourse);
router.get('/', protect, getMyEnrollments);
router.get('/check/:courseId', protect, checkEnrollment);

module.exports = router;