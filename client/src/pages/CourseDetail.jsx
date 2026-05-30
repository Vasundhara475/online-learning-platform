import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getCourseById, checkEnrollment, enrollInCourse,
         updateProgress, getProgress, getSimilarCourses } from '../services/api';
import ProgressBar from '../components/ProgressBar';
import CourseCard from '../components/CourseCard';

const levelColors = { Beginner: 'badge-green', Intermediate: 'badge-blue', Advanced: 'badge-purple' };

export default function CourseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [enrolled, setEnrolled] = useState(false);
  const [progress, setProgress] = useState({ completedLessons: [], percentComplete: 0 });
  const [similar, setSimilar] = useState([]);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [msg, setMsg] = useState('');

  useEffect(() => {
  const loadData = async () => {
    try {
      // Load course first (most important)
      const courseRes = await getCourseById(id);
      setCourse(courseRes.data.course);

      // Load these separately so one failure doesn't break everything
      try {
        const enrollRes = await checkEnrollment(id);
        setEnrolled(enrollRes.data.enrolled);
      } catch (e) { console.log('enrollment check failed', e); }

      try {
        const progressRes = await getProgress(id);
        setProgress(progressRes.data.progress || { completedLessons: [], percentComplete: 0 });
      } catch (e) { console.log('progress check failed', e); }

      try {
        const simRes = await getSimilarCourses(id);
        setSimilar(simRes.data.similar || []);
      } catch (e) { console.log('similar check failed', e); }

    } catch (err) {
      console.error('Course load failed:', err);
    } finally {
      setLoading(false);
    }
  };

  loadData();
}, [id]);

  const handleEnroll = async () => {
    setEnrolling(true);
    try {
      await enrollInCourse(id);
      setEnrolled(true);
      setMsg('🎉 Enrolled successfully! Start learning now.');
    } catch (err) {
      setMsg(err.response?.data?.message || 'Enrollment failed');
    } finally {
      setEnrolling(false);
    }
  };

  const handleLessonComplete = async (lessonOrder) => {
    try {
      const { data } = await updateProgress(id, lessonOrder);
      setProgress(data.progress);
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return (
    <div className="flex justify-center items-center min-h-[60vh]">
      <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (!course) return (
    <div className="text-center py-20">
      <div className="text-5xl mb-4">😕</div>
      <p className="text-gray-400">Course not found</p>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main */}
        <div className="lg:col-span-2 space-y-6">
          {/* Hero */}
          <div className="relative overflow-hidden rounded-2xl">
            <img src={course.thumbnail} alt={course.title}
              className="w-full h-56 object-cover"
              onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=400'; }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-900 to-transparent" />
          </div>

          <div>
            <div className="flex flex-wrap gap-2 mb-3">
              <span className={`badge ${levelColors[course.level]}`}>{course.level}</span>
              <span className="badge badge-purple">{course.category}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white mb-3">{course.title}</h1>
            <p className="text-gray-400 leading-relaxed">{course.description}</p>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {[
              ['⏱️', `${course.duration}h`, 'Duration'],
              ['⭐', course.rating, 'Rating'],
              ['👥', course.studentsEnrolled?.toLocaleString(), 'Students'],
            ].map(([icon, val, label]) => (
              <div key={label} className="card p-4 text-center">
                <div className="text-xl mb-1">{icon}</div>
                <div className="font-bold text-white">{val}</div>
                <div className="text-xs text-gray-500">{label}</div>
              </div>
            ))}
          </div>

          {/* Instructor */}
          <div className="card flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-xl font-bold flex-shrink-0">
              {course.instructor?.charAt(0)}
            </div>
            <div>
              <p className="text-xs text-gray-500">Instructor</p>
              <p className="font-semibold text-white">👨‍🏫 {course.instructor}</p>
            </div>
          </div>

          {/* Lessons */}
          {course.lessons?.length > 0 && (
            <div className="card space-y-3">
              <h3 className="font-bold text-white text-lg mb-4">📋 Course Curriculum</h3>
              {enrolled && (
                <ProgressBar percent={progress.percentComplete} label="Your Progress" height="h-3" />
              )}
              <div className="space-y-2 mt-4">
                {course.lessons.sort((a, b) => a.order - b.order).map((lesson) => {
                  const done = progress.completedLessons?.includes(lesson.order);
                  return (
                    <div key={lesson.order}
                      className={`flex items-center justify-between p-3 rounded-xl border transition-all
                        ${done ? 'bg-green-500/10 border-green-500/30' : 'bg-dark-700/50 border-white/5'}`}>
                      <div className="flex items-center gap-3">
                        <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0
                          ${done ? 'bg-green-500 text-white' : 'bg-dark-600 text-gray-400'}`}>
                          {done ? '✓' : lesson.order}
                        </div>
                        <span className={`text-sm ${done ? 'text-green-300' : 'text-gray-300'}`}>
                          {lesson.title}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-gray-500">⏱️ {lesson.duration}m</span>
                        {enrolled && !done && (
                          <button onClick={() => handleLessonComplete(lesson.order)}
                            className="text-xs px-2.5 py-1 bg-purple-600/30 hover:bg-purple-600/50 text-purple-300 rounded-lg transition-all border border-purple-500/30">
                            Mark Done ✓
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Tags */}
          {course.tags?.length > 0 && (
            <div className="card">
              <h3 className="font-bold text-white mb-3">🏷️ Tags</h3>
              <div className="flex flex-wrap gap-2">
                {course.tags.map(tag => (
                  <span key={tag} className="badge badge-blue">#{tag}</span>
                ))}
              </div>
            </div>
          )}

          {/* Similar courses */}
          {similar.length > 0 && (
            <div>
              <h3 className="font-bold text-white text-lg mb-4">🔗 Similar Courses</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {similar.map(c => <CourseCard key={c._id} course={c} />)}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 card space-y-4">
            <h3 className="font-bold text-white text-xl">
              {enrolled ? '📖 Continue Learning' : '🎓 Start Learning'}
            </h3>

            {msg && (
              <div className={`p-3 rounded-xl text-sm border ${
                msg.includes('🎉')
                  ? 'bg-green-500/10 border-green-500/30 text-green-400'
                  : 'bg-red-500/10 border-red-500/30 text-red-400'
              }`}>{msg}</div>
            )}

            {enrolled ? (
              <div className="space-y-3">
                <ProgressBar percent={progress.percentComplete} label="Progress" height="h-3" />
                <div className="text-sm text-gray-400 text-center">
                  {progress.completedLessons?.length || 0} / {course.lessons?.length} lessons completed
                </div>
                {progress.percentComplete === 100 && (
                  <div className="text-center p-4 bg-green-500/10 border border-green-500/30 rounded-xl">
                    <div className="text-3xl mb-2">🏆</div>
                    <p className="text-green-400 font-semibold">Course Complete!</p>
                  </div>
                )}
              </div>
            ) : (
              <button onClick={handleEnroll} disabled={enrolling} className="btn-primary w-full disabled:opacity-50">
                {enrolling ? '⏳ Enrolling...' : '🚀 Enroll Free'}
              </button>
            )}

            <div className="space-y-2 text-sm text-gray-400">
              <div className="flex justify-between">
                <span>📚 Lessons</span>
                <span className="text-white">{course.lessons?.length || 0}</span>
              </div>
              <div className="flex justify-between">
                <span>⏱️ Duration</span>
                <span className="text-white">{course.duration}h</span>
              </div>
              <div className="flex justify-between">
                <span>📊 Level</span>
                <span className="text-white">{course.level}</span>
              </div>
              <div className="flex justify-between">
                <span>🏷️ Category</span>
                <span className="text-white text-xs">{course.category}</span>
              </div>
            </div>

            <div>
              <p className="text-xs text-gray-500 mb-2">Skills you'll gain:</p>
              <div className="flex flex-wrap gap-1">
                {course.skills?.map(s => (
                  <span key={s} className="badge badge-purple text-xs">{s}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}