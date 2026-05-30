const Enrollment = require('../models/Enrollment');
const Course = require('../models/Course');
const Progress = require('../models/Progress');

// @POST /api/enrollments/:courseId  (protected)
const enrollCourse = async (req, res) => {
  try {
    const { courseId } = req.params;
    const userId = req.user._id;

    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ message: '📚 Course not found' });

    const existing = await Enrollment.findOne({ user: userId, course: courseId });
    if (existing) return res.status(400).json({ message: '⚠️ Already enrolled in this course' });

    const enrollment = await Enrollment.create({ user: userId, course: courseId });

    // Create initial progress record
    await Progress.create({ user: userId, course: courseId });

    // Increment enrolled count
    await Course.findByIdAndUpdate(courseId, { $inc: { studentsEnrolled: 1 } });

    res.status(201).json({ message: '🎉 Enrolled successfully!', enrollment });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @GET /api/enrollments  (protected)
const getMyEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ user: req.user._id })
      .populate('course')
      .sort({ enrolledAt: -1 });

    res.json({ enrollments });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @GET /api/enrollments/check/:courseId  (protected)
const checkEnrollment = async (req, res) => {
  try {
    const enrollment = await Enrollment.findOne({
      user: req.user._id,
      course: req.params.courseId
    });
    res.json({ enrolled: !!enrollment, enrollment });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { enrollCourse, getMyEnrollments, checkEnrollment };