const Progress = require('../models/Progress');
const Enrollment = require('../models/Enrollment');
const Course = require('../models/Course');

// @PUT /api/progress/:courseId/lesson  (protected)
const updateProgress = async (req, res) => {
  try {
    const { courseId } = req.params;
    const { lessonOrder } = req.body;
    const userId = req.user._id;

    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ message: 'Course not found' });

    let progress = await Progress.findOne({ user: userId, course: courseId });
    if (!progress) {
      progress = await Progress.create({ user: userId, course: courseId });
    }

    // Add lesson if not already completed
    if (!progress.completedLessons.includes(lessonOrder)) {
      progress.completedLessons.push(lessonOrder);
    }
    progress.lastWatched = lessonOrder;

    const totalLessons = course.lessons.length;
    progress.percentComplete = totalLessons > 0
      ? Math.round((progress.completedLessons.length / totalLessons) * 100)
      : 0;

    await progress.save();

    // Update enrollment completion percentage
    await Enrollment.findOneAndUpdate(
      { user: userId, course: courseId },
      {
        completionPercentage: progress.percentComplete,
        status: progress.percentComplete === 100 ? 'completed' : 'active'
      }
    );

    res.json({ message: '✅ Progress updated!', progress });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @GET /api/progress/:courseId  (protected)
const getProgress = async (req, res) => {
  try {
    const progress = await Progress.findOne({
      user: req.user._id,
      course: req.params.courseId
    });
    res.json({ progress: progress || { completedLessons: [], percentComplete: 0 } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { updateProgress, getProgress };