import React from 'react';

export default function ProgressBar({ percent = 0, label = '', showLabel = true, height = 'h-2' }) {
  const getColor = () => {
    if (percent === 100) return 'from-green-400 to-emerald-500';
    if (percent >= 60) return 'from-blue-400 to-cyan-500';
    if (percent >= 30) return 'from-yellow-400 to-orange-400';
    return 'from-purple-500 to-pink-500';
  };

  return (
    <div className="w-full">
      {showLabel && (
        <div className="flex justify-between text-xs text-gray-400 mb-1.5">
          <span>{label}</span>
          <span className={percent === 100 ? 'text-green-400 font-semibold' : ''}>
            {percent === 100 ? '✅ Complete' : `${percent}%`}
          </span>
        </div>
      )}
      <div className={`${height} bg-dark-600 rounded-full overflow-hidden`}>
        <div
          className={`h-full bg-gradient-to-r ${getColor()} rounded-full transition-all duration-700 ease-out`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}