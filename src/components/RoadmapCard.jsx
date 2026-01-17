import { useState, useEffect } from 'react';

function RoadmapCard({ quarter, year, onMilestoneClick }) {
  const [isHovered, setIsHovered] = useState(false);
  const [countdown, setCountdown] = useState(null);

  // Countdown for Demo Day (7 March 2026)
  useEffect(() => {
    const demoDayMilestone = quarter.milestones.find(m => m.id === 'demo-day-1');
    if (!demoDayMilestone || !demoDayMilestone.date) return;

    const updateCountdown = () => {
      const now = new Date();
      const demoDate = new Date(demoDayMilestone.date);
      const diff = demoDate - now;

      if (diff > 0 && diff < 30 * 24 * 60 * 60 * 1000) { // Less than 30 days
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        setCountdown({ days, hours });
      } else {
        setCountdown(null);
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000 * 60 * 60); // Update every hour

    return () => clearInterval(interval);
  }, [quarter.milestones]);

  const getStatusStyles = (status) => {
    const styles = {
      COMPLETED: {
        bg: 'bg-gradient-to-br from-green-500 to-emerald-600',
        border: 'border-green-400',
        shadow: 'shadow-green-200',
        icon: '✅',
        pulse: false
      },
      IN_PROGRESS: {
        bg: 'bg-gradient-to-br from-blue-600 to-indigo-700',
        border: 'border-blue-400',
        shadow: 'shadow-blue-200',
        icon: '🎯',
        pulse: true
      },
      UPCOMING: {
        bg: 'bg-gradient-to-br from-gray-400 to-gray-500',
        border: 'border-gray-300',
        shadow: 'shadow-gray-200',
        icon: '⏳',
        pulse: false
      }
    };
    return styles[status] || styles.UPCOMING;
  };

  const statusStyle = getStatusStyles(quarter.status);

  const completedCount = quarter.milestones.filter(m => m.completed).length;
  const totalCount = quarter.milestones.length;
  const progressPercent = (completedCount / totalCount) * 100;

  return (
    <div
      className={`flex-shrink-0 w-full md:w-[320px] ${statusStyle.pulse ? 'animate-pulse-slow' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`
          relative h-full bg-white rounded-2xl shadow-lg border-2
          ${statusStyle.border} ${isHovered ? 'shadow-2xl scale-105' : 'shadow-lg'}
          transition-all duration-300 ease-out overflow-hidden
        `}
      >
        {/* Status Strip */}
        <div className={`h-2 ${statusStyle.bg}`} />

        {/* Card Header */}
        <div className={`${statusStyle.bg} text-white p-4`}>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{statusStyle.icon}</span>
              <h3 className="text-xl font-bold">
                {quarter.quarter} {year}
              </h3>
            </div>
            {quarter.status === 'IN_PROGRESS' && (
              <span className="px-2 py-1 bg-white bg-opacity-20 rounded-full text-xs font-semibold animate-pulse">
                LIVE
              </span>
            )}
          </div>
          <p className="text-sm opacity-90">{quarter.period}</p>

          {/* Progress bar */}
          {quarter.status !== 'UPCOMING' && (
            <div className="mt-3">
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-medium">Progress</span>
                <span className="text-xs font-bold">{completedCount}/{totalCount}</span>
              </div>
              <div className="w-full bg-white bg-opacity-30 rounded-full h-2">
                <div
                  className="bg-white h-2 rounded-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Countdown Banner (only for Demo Day if <30 days) */}
        {countdown && (
          <div className="bg-orange-500 text-white px-4 py-2 flex items-center justify-between animate-pulse">
            <span className="text-sm font-bold">🔥 Demo Day</span>
            <span className="text-sm font-mono">
              {countdown.days}d {countdown.hours}h
            </span>
          </div>
        )}

        {/* Card Body */}
        <div className="p-4 space-y-3">
          {/* Details */}
          {quarter.details && (
            <p className="text-sm text-gray-600 italic border-l-2 border-blue-500 pl-3">
              {quarter.details}
            </p>
          )}

          {/* Milestones */}
          <div className="space-y-2">
            {quarter.milestones.map((milestone, idx) => (
              <button
                key={milestone.id || idx}
                onClick={() => onMilestoneClick(milestone, quarter)}
                className="w-full text-left group"
              >
                <div className="flex items-start gap-2 p-2 rounded-lg hover:bg-blue-50 transition-colors">
                  <span className="text-gray-400 mt-1 flex-shrink-0">
                    {milestone.completed ? '✓' : '•'}
                  </span>
                  <p className={`text-sm leading-relaxed ${
                    milestone.completed
                      ? 'text-gray-500 line-through'
                      : 'text-gray-800 group-hover:text-blue-600'
                  }`}>
                    {milestone.text}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Target */}
          {quarter.target && (
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex items-center gap-2 text-gray-900">
                <span className="text-green-600 font-bold">🎯</span>
                <p className="font-bold text-sm">{quarter.target}</p>
              </div>
            </div>
          )}

          {/* Year Target (Q4 only) */}
          {quarter.yearTarget && (
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-3 rounded-lg border border-purple-200">
              <p className="text-sm font-bold text-purple-900">
                🏆 {quarter.yearTarget}
              </p>
            </div>
          )}
        </div>

        {/* Hover Tooltip */}
        {isHovered && quarter.status !== 'UPCOMING' && (
          <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-4 py-2 bg-gray-900 text-white text-xs rounded-lg shadow-lg whitespace-nowrap animate-fadeIn z-10">
            Click pe milestone pentru detalii
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1 border-4 border-transparent border-t-gray-900" />
          </div>
        )}
      </div>
    </div>
  );
}

export default RoadmapCard;
