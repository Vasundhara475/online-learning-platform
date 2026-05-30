const mongoose = require('mongoose');

const lessonSchema = new mongoose.Schema({
  title: { type: String, required: true },
  duration: { type: Number, required: true }, // minutes
  order: { type: Number, required: true },
  videoUrl: { type: String, default: '' }
});

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Course title required'],
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  instructor: {
    type: String,
    required: true
  },
  thumbnail: {
    type: String,
    default: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=400'
  },
  category: {
    type: String,
    required: true,
    enum: ['Web Development', 'Backend Development', 'Data Science', 'Design',
           'Cloud Computing', 'DevOps', 'Mobile Development', 'Cybersecurity']
  },
  level: {
    type: String,
    enum: ['Beginner', 'Intermediate', 'Advanced'],
    default: 'Beginner'
  },
  duration: { type: Number, default: 0 }, // hours
  price: { type: Number, default: 0 },
  tags: { type: [String], default: [] },
  skills: { type: [String], default: [] },
  rating: { type: Number, default: 0, min: 0, max: 5 },
  studentsEnrolled: { type: Number, default: 0 },
  lessons: [lessonSchema]
}, { timestamps: true });

// Text index for search
courseSchema.index({ title: 'text', description: 'text', tags: 'text' });

module.exports = mongoose.model('Course', courseSchema);