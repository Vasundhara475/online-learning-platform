const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course',
    required: true
  },
  completedLessons: {
    type: [Number],  // Array of lesson orders completed
    default: []
  },
  lastWatched: {
    type: Number,   // Lesson order
    default: 0
  },
  percentComplete: {
    type: Number,
    default: 0
  }
}, { timestamps: true });

progressSchema.index({ user: 1, course: 1 }, { unique: true });

module.exports = mongoose.model('Progress', progressSchema);