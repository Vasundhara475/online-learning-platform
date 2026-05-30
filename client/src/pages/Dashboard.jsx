import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getMyEnrollments } from '../services/api';
import CourseCard from '../components/CourseCard';
import RecommendationSlider from '../components/RecommendationSlider';
import ProgressBar from '../components/ProgressBar';

const GREETINGS = ['Good morning', 'Good afternoon', 'Good evening'];
const getGreeting = () => {
  const h = new Date().getHours();
  if (h < 12) return GREETINGS[0];
  if (h < 18) return GREETINGS[1];
  return GREETINGS[2];
};

export default function Dashboard() {
  const { user } = useAuth();
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyEnrollments()
      .then(({ data }) => setEnrollments(data.enrollments))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const completed = enrollments.filter(e => e.status === 'completed').length;
  const avgProgress = enrollments.length > 0
    ? Math.round(enrollments.reduce((s, e) => s + (e.completionPercentage || 0), 0) / enrollments.length)
    : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-purple-900/50 via-dark-700 to-pink-900/50 border border-white/10 p-8">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative">
          <p className="text-gray-400 text-sm mb-1">☀️ {getGreeting()},</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
            {user?.name} 👋
          </h1>
          <p className="text-gray-400 text-sm mb-6">
            {enrollments.length === 0
              ? "You haven't enrolled in any courses yet. Let's get started! 🚀"
              : `You're enrolled in ${enrollments.length} course${enrollments.length !== 1 ? 's' : ''}. Keep it up! 💪`}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/courses" className="btn-primary text-sm">🔍 Browse Courses</Link>
            {enrollments.length > 0 && (
              <Link to="/enrolled" className="btn-secondary text-sm">📖 Continue Learning</Link>
            )}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { icon: '📚', label: 'Enrolled', value: enrollments.length, color: 'purple' },
          { icon: '✅', label: 'Completed', value: completed, color: 'green' },
          { icon: '📈', label: 'Avg Progress', value: `${avgProgress}%`, color: 'blue' },
          { icon: '🎯', label: 'Interests', value: user?.interests?.length || 0, color: 'pink' },
        ].map(stat => (
          <div key={stat.label} className="card p-5 text-center">
            <div className="text-3xl mb-2">{stat.icon}</div>
            <div className={`text-2xl font-bold text-${stat.color}-400`}>{stat.value}</div>
            <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Recommendations */}
      <div>
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-xl font-bold text-white">🤖 Recommended For You</h2>
            <p className="text-gray-500 text-sm mt-1">Personalized picks based on your profile</p>
          </div>
          <Link to="/courses" className="text-purple-400 text-sm hover:text-pink-400 transition-colors">
            View all →
          </Link>
        </div>
        <RecommendationSlider />
      </div>

      {/* In-progress courses */}
      {enrollments.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-xl font-bold text-white">⏳ Continue Learning</h2>
              <p className="text-gray-500 text-sm mt-1">Pick up where you left off</p>
            </div>
            <Link to="/enrolled" className="text-purple-400 text-sm hover:text-pink-400 transition-colors">
              View all →
            </Link>
          </div>
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1,2,3].map(i => <div key={i} className="h-72 bg-dark-800 rounded-2xl animate-pulse" />)}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {enrollments.slice(0, 3).map(({ course, completionPercentage }) => (
                <CourseCard key={course._id} course={{ ...course, completionPercentage }} enrolled />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Interests & Skills */}
      {(user?.interests?.length > 0 || user?.skills?.length > 0) && (
        <div className="grid md:grid-cols-2 gap-6">
          <div className="card">
            <h3 className="font-bold text-white mb-4">🎯 Your Interests</h3>
            <div className="flex flex-wrap gap-2">
              {user.interests.map(i => (
                <span key={i} className="badge badge-purple">{i}</span>
              ))}
              {user.interests.length === 0 && (
                <Link to="/profile" className="text-sm text-gray-500 hover:text-purple-400">
                  Add interests in Profile →
                </Link>
              )}
            </div>
          </div>
          <div className="card">
            <h3 className="font-bold text-white mb-4">💡 Your Skills</h3>
            <div className="flex flex-wrap gap-2">
              {user.skills.map(s => (
                <span key={s} className="badge badge-pink">{s}</span>
              ))}
              {user.skills.length === 0 && (
                <Link to="/profile" className="text-sm text-gray-500 hover:text-purple-400">
                  Add skills in Profile →
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}