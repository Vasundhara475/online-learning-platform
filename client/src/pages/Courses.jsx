import React, { useEffect, useState } from 'react';
import { getCourses, getMyEnrollments } from '../services/api';
import CourseCard from '../components/CourseCard';

const CATEGORIES = ['All', 'Web Development', 'Backend Development', 'Data Science',
                    'Design', 'Cloud Computing', 'DevOps', 'Mobile Development', 'Cybersecurity'];
const LEVELS     = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [enrolledIds, setEnrolledIds] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [level, setLevel] = useState('All');
  const [total, setTotal] = useState(0);

  useEffect(() => {
    getMyEnrollments()
      .then(({ data }) => setEnrolledIds(new Set(data.enrollments.map(e => e.course._id))))
      .catch(console.error);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => loadCourses(), 300);
    return () => clearTimeout(timer);
  }, [search, category, level]);

  const loadCourses = async () => {
    setLoading(true);
    try {
      const params = {};
      if (search) params.search = search;
      if (category !== 'All') params.category = category;
      if (level !== 'All') params.level = level;
      const { data } = await getCourses(params);
      setCourses(data.courses);
      setTotal(data.total);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">📚 Browse Courses</h1>
        <p className="text-gray-400">
          {total > 0 ? `${total} courses available — find your next skill 🚀` : 'Discover your next course'}
        </p>
      </div>

      {/* Search + filters */}
      <div className="space-y-4 mb-8">
        <input
          type="text" value={search} onChange={e => setSearch(e.target.value)}
          placeholder="🔍 Search courses, topics, instructors..."
          className="input-dark text-sm"
        />
        <div className="flex flex-wrap gap-2">
          <span className="text-xs text-gray-500 flex items-center mr-2">Category:</span>
          {CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all
                ${category === cat
                  ? 'bg-purple-600/30 border-purple-500 text-purple-300'
                  : 'bg-dark-700 border-white/10 text-gray-400 hover:border-purple-500/40'}`}>
              {cat}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="text-xs text-gray-500 flex items-center mr-2">Level:</span>
          {LEVELS.map(lvl => (
            <button key={lvl} onClick={() => setLevel(lvl)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all
                ${level === lvl
                  ? 'bg-pink-600/30 border-pink-500 text-pink-300'
                  : 'bg-dark-700 border-white/10 text-gray-400 hover:border-pink-500/40'}`}>
              {lvl}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-80 bg-dark-800 rounded-2xl animate-pulse" />
          ))}
        </div>
      ) : courses.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-5xl mb-4">🔍</div>
          <p className="text-gray-400 text-lg mb-2">No courses found</p>
          <p className="text-gray-600 text-sm">Try adjusting your search or filters</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {courses.map(course => (
            <CourseCard key={course._id} course={course} enrolled={enrolledIds.has(course._id)} />
          ))}
        </div>
      )}
    </div>
  );
}