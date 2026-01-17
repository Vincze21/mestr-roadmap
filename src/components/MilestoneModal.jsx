import { useEffect } from 'react';

function MilestoneModal({ milestone, quarter, onClose }) {
  // Close on ESC key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  if (!milestone) return null;

  const getStatusBadge = (status) => {
    const badges = {
      COMPLETED: { bg: 'bg-green-100', text: 'text-green-800', label: 'Completat' },
      IN_PROGRESS: { bg: 'bg-blue-100', text: 'text-blue-800', label: 'În Progres' },
      UPCOMING: { bg: 'bg-gray-100', text: 'text-gray-800', label: 'Viitor' }
    };
    const badge = badges[status] || badges.UPCOMING;
    return (
      <span className={`px-3 py-1 rounded-full text-sm font-medium ${badge.bg} ${badge.text}`}>
        {badge.label}
      </span>
    );
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-slideUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-6 rounded-t-2xl">
          <div className="flex justify-between items-start mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-2xl">{quarter.icon}</span>
                <h3 className="text-sm font-medium opacity-90">
                  {quarter.quarter} {quarter.period}
                </h3>
              </div>
              <h2 className="text-2xl font-bold leading-tight">
                {milestone.text}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:bg-white hover:bg-opacity-20 rounded-full p-2 transition-colors ml-4"
              aria-label="Close"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="flex items-center gap-3">
            {getStatusBadge(quarter.status)}
            {milestone.date && (
              <div className="flex items-center gap-2 text-white text-sm">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="font-medium">{new Date(milestone.date).toLocaleDateString('ro-RO', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric'
                })}</span>
              </div>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Importance */}
          {milestone.importance && (
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <span className="text-orange-500">⚡</span>
                De ce e important?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {milestone.importance}
              </p>
            </div>
          )}

          {/* Context */}
          {milestone.context && (
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
              <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <span className="text-blue-600">💡</span>
                Context
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {milestone.context}
              </p>
            </div>
          )}

          {/* Quarter Details */}
          {quarter.details && (
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-2">
                {quarter.quarter} în context
              </h3>
              <p className="text-gray-700">
                {quarter.details}
              </p>
            </div>
          )}

          {/* Quarter Target */}
          {quarter.target && (
            <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
              <div className="bg-green-500 text-white rounded-full p-3">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Target {quarter.quarter}</p>
                <p className="text-lg font-bold text-gray-900">{quarter.target}</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-gray-50 p-6 rounded-b-2xl border-t border-gray-200">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">
              Roadmap MESTR • 2026-2028
            </p>
            <button
              onClick={onClose}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
            >
              Închide
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MilestoneModal;
