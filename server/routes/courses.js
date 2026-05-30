const express = require('express');
const router = express.Router();
const { getCourses, getCourseById, getCategories } = require('../controllers/courseController');

router.get('/', getCourses);
router.get('/categories', getCategories);  // ← must be BEFORE /:id
router.get('/:id', getCourseById);

module.exports = router;