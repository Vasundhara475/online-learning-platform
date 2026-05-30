import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getMyEnrollments } from '../services/api';
import CourseCard from '../components/CourseCard';
import ProgressBar from '../components/ProgressBar';

export default function Enrolled() {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    getMyEnrollments()
      .then(({ data }) => setEnrollments(data.enrollments))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered = enrollments.filter(e => {
    if (filter === 'active') return e.status === 'active';
    if (filter === 'completed') return e.status === 'completed';
    return true;
  });

  const totalProgress = enrollments.length > 0
    ? Math.round(enrollments.reduce((s, e) => s + (e.completionPercentage || 0), 0) / enrollments.length)
    : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">🎯 My Learning</h1>
        <p className="text-gray-400">Track your enrolled courses and progress</p>
      </div>

      {/* Stats */}
      {enrollments.length > 0 && (
        <div className="grid grid-cols-3 gap-4">
          <div className="card p-5 text-center">
            <div className="text-2xl mb-1">📚</div>
            <div className="text-2xl font-bold text-purple-400">{enrollments.length}</div>
            <div className="text-xs text-gray-500">Enrolled</div>
          </div>
          <div className="card p-5 text-center">
            <div className="text-2xl mb-1">✅</div>
            <div className="text-2xl font-bold text-green-400">
              {enrollments.filter(e => e.status === 'completed').length}
            </div>
            <div className="text-xs text-gray-500">Completed</div>
          </div>
          <div className="card p-5 text-center">
            <div className="text-2xl mb-1">📈</div>
            <div className="text-2xl font-bold text-blue-400">{totalProgress}%</div>
            <div className="text-xs text-gray-500">Avg Progress</div>
          </div>
        </div>
      )}

      {/* Filters */}
      {enrollments.length > 0 && (
        <div className="flex gap-2">
          {['all', 'active', 'completed'].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-medium border capitalize transition-all
                ${filter === f
                  ? 'bg-purple-600/30 border-purple-500 text-purple-300'
                  : 'bg-dark-700 border-white/10 text-gray-400 hover:border-purple-500/40'}`}>
              {f === 'all' ? '🌐 All' : f === 'active' ? '⏳ In Progress' : '✅ Completed'}
            </button>
          ))}
        </div>
      )}

      {/* Course list */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1,2,3].map(i => <div key={i} className="h-80 bg-dark-800 rounded-2xl animate-pulse" />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">📭</div>
          <h2 className="text-xl font-semibold text-white mb-2">
            {enrollments.length === 0 ? "No courses yet!" : "No courses in this category"}
          </h2>
          <p className="text-gray-400 mb-6">
            {enrollments.length === 0 ? "Browse and enroll in your first course to start learning 🚀" : ""}
          </p>
          {enrollments.length === 0 && (
            <Link to="/courses" className="btn-primary">🔍 Browse Courses</Link>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map(({ course, completionPercentage, status }) => (
            <CourseCard key={course._id} course={{ ...course, completionPercentage }} enrolled />
          ))}
        </div>
      )}
    </div>
  );
}