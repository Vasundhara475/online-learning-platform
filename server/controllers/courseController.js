const mongoose = require('mongoose');
const Course = require('../models/Course');

// @GET /api/courses
const getCourses = async (req, res) => {
  try {
    const { category, level, search, page = 1, limit = 12 } = req.query;
    const filter = {};

    if (category && category !== 'All') filter.category = category;
    if (level && level !== 'All') filter.level = level;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }

    const total = await Course.countDocuments(filter);
    const courses = await Course.find(filter)
      .sort({ studentsEnrolled: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json({
      courses,
      total,
      page: Number(page),
      pages: Math.ceil(total / limit)
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @GET /api/courses/:id
const getCourseById = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Handle both ObjectId and string _id
    let course = null;
    
    if (mongoose.Types.ObjectId.isValid(id)) {
      course = await Course.findById(id);
    }
    
    // Fallback: search by string match
    if (!course) {
      course = await Course.findOne({ _id: id });
    }

    if (!course) return res.status(404).json({ message: '📚 Course not found' });
    res.json({ course });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @GET /api/courses/categories
const getCategories = async (req, res) => {
  try {
    const categories = await Course.distinct('category');
    res.json({ categories });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getCourses, getCourseById, getCategories };