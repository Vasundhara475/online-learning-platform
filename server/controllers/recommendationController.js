const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');
const User = require('../models/User');

// @GET /api/recommendations  (protected)
// Hybrid: content-based (interests+skills) + popularity boost
const getRecommendations = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    // Get already-enrolled course IDs
    const enrollments = await Enrollment.find({ user: user._id });
    const enrolledIds = enrollments.map(e => e.course.toString());

    // Score each course
    const allCourses = await Course.find({ _id: { $nin: enrolledIds } });

    const scored = allCourses.map(course => {
      let score = 0;

      // +3 per matching interest
      if (user.interests.includes(course.category)) score += 3;

      // +2 per matching skill
      const skillMatches = course.skills.filter(s =>
        user.skills.some(us => us.toLowerCase() === s.toLowerCase())
      );
      score += skillMatches.length * 2;

      // +1 per matching tag
      const tagMatches = course.tags.filter(t =>
        user.skills.some(us => us.toLowerCase().includes(t.toLowerCase()))
      );
      score += tagMatches.length;

      // Popularity boost (log scale)
      score += Math.log10(course.studentsEnrolled + 1) * 0.5;

      // Rating boost
      score += course.rating * 0.3;

      return { course, score };
    });

    // Sort by score descending, take top 8
    scored.sort((a, b) => b.score - a.score);
    const recommendations = scored.slice(0, 8).map(s => s.course);

    res.json({ recommendations });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @GET /api/recommendations/similar/:courseId
const getSimilarCourses = async (req, res) => {
  try {
    const course = await Course.findById(req.params.courseId);
    if (!course) return res.status(404).json({ message: 'Course not found' });

    // Find courses in same category or sharing tags
    const similar = await Course.find({
      _id: { $ne: course._id },
      $or: [
        { category: course.category },
        { tags: { $in: course.tags } }
      ]
    })
      .sort({ studentsEnrolled: -1 })
      .limit(4);

    res.json({ similar });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getRecommendations, getSimilarCourses };