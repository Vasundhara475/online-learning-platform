import React, { useEffect, useState, useRef } from 'react';
import CourseCard from './CourseCard';
import { getRecommendations } from '../services/api';

export default function RecommendationSlider() {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const scrollRef = useRef(null);

  useEffect(() => {
    getRecommendations()
      .then(({ data }) => setRecommendations(data.recommendations))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 300, behavior: 'smooth' });
    }
  };

  if (loading) return (
    <div className="flex gap-4 overflow-hidden">
      {[1,2,3,4].map(i => (
        <div key={i} className="min-w-[280px] h-72 bg-dark-800 rounded-2xl animate-pulse" />
      ))}
    </div>
  );

  if (!recommendations.length) return (
    <p className="text-gray-500 text-sm">Update your interests in Profile to see recommendations! 🎯</p>
  );

  return (
    <div className="relative">
      <div ref={scrollRef} className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide scroll-smooth"
        style={{ scrollbarWidth: 'none' }}>
        {recommendations.map(course => (
          <div key={course._id} className="min-w-[280px] max-w-[280px]">
            <CourseCard course={course} />
          </div>
        ))}
      </div>
      {recommendations.length > 3 && (
        <div className="flex gap-2 mt-3 justify-end">
          <button onClick={() => scroll(-1)} className="p-2 bg-dark-700 hover:bg-purple-600/30 rounded-lg transition-all">
            ◀
          </button>
          <button onClick={() => scroll(1)} className="p-2 bg-dark-700 hover:bg-purple-600/30 rounded-lg transition-all">
            ▶
          </button>
        </div>
      )}
    </div>
  );
}