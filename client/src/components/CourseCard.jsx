import React from 'react';
import { Link } from 'react-router-dom';

const levelColors = {
  Beginner:     'badge-green',
  Intermediate: 'badge-blue',
  Advanced:     'badge-purple',
};

const categoryEmoji = {
  'Web Development':     '🌐',
  'Backend Development': '⚙️',
  'Data Science':        '📊',
  'Design':              '🎨',
  'Cloud Computing':     '☁️',
  'DevOps':              '🔧',
  'Mobile Development':  '📱',
  'Cybersecurity':       '🔒',
};

export default function CourseCard({ course, enrolled = false }) {
  return (
    <Link to={`/courses/${course._id}`}>
      <div className="card group cursor-pointer h-full flex flex-col overflow-hidden p-0">
        {/* Thumbnail */}
        <div className="relative overflow-hidden rounded-t-2xl h-44">
          <img
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=400'; }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent" />
          <div className="absolute top-3 left-3">
            <span className={`badge ${levelColors[course.level] || 'badge-blue'}`}>
              {course.level}
            </span>
          </div>
          {enrolled && (
            <div className="absolute top-3 right-3">
              <span className="badge badge-green">✅ Enrolled</span>
            </div>
          )}
          <div className="absolute bottom-3 left-3 text-2xl">
            {categoryEmoji[course.category] || '📚'}
          </div>
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col flex-1">
          <p className="text-xs text-purple-400 mb-1 font-medium">{course.category}</p>
          <h3 className="font-semibold text-white text-sm leading-snug mb-2 group-hover:text-purple-300 transition-colors line-clamp-2">
            {course.title}
          </h3>
          <p className="text-gray-500 text-xs mb-3 line-clamp-2">{course.description}</p>

          <div className="mt-auto space-y-2">
            <p className="text-xs text-gray-400">👨‍🏫 {course.instructor}</p>
            <div className="flex items-center justify-between text-xs text-gray-400">
              <span>⏱️ {course.duration}h</span>
              <span>⭐ {course.rating}</span>
              <span>👥 {course.studentsEnrolled?.toLocaleString()}</span>
            </div>
            {enrolled && course.completionPercentage !== undefined && (
              <div>
                <div className="flex justify-between text-xs text-gray-400 mb-1">
                  <span>Progress</span>
                  <span>{course.completionPercentage}%</span>
                </div>
                <div className="h-1.5 bg-dark-600 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-500"
                    style={{ width: `${course.completionPercentage}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}