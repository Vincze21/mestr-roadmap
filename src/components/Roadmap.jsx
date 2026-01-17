import { useState, useEffect, useRef } from 'react';
import RoadmapCard from './RoadmapCard';
import MilestoneModal from './MilestoneModal';
import roadmapData from '../data/roadmapData';

function Roadmap() {
  const [selectedMilestone, setSelectedMilestone] = useState(null);
  const [selectedQuarter, setSelectedQuarter] = useState(null);
  const [visibleSections, setVisibleSections] = useState(new Set());
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [email, setEmail] = useState('');
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const timelineRef = useRef(null);

  const totalMilestones = roadmapData.getTotalMilestones();
  const completedMilestones = roadmapData.getCompletedMilestones();
  const progressPercent = (completedMilestones / totalMilestones) * 100;

  // Intersection Observer for fade-in animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set([...prev, entry.target.dataset.section]));
          }
        });
      },
      { threshold: 0.1 }
    );

    const sections = document.querySelectorAll('[data-section]');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const handleMilestoneClick = (milestone, quarter) => {
    setSelectedMilestone(milestone);
    setSelectedQuarter(quarter);
  };

  const handleShare = (platform) => {
    const url = window.location.href;
    const text = 'De la 0 la 1.000+ absolvenți în 3 ani - Roadmap MESTR';

    const shareUrls = {
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`
    };

    if (shareUrls[platform]) {
      window.open(shareUrls[platform], '_blank', 'width=600,height=400');
    }
  };

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    // TODO: Integrate with email service (Mailchimp, ConvertKit, etc.)
    console.log('Email submitted:', email);
    setEmailSubmitted(true);
    setTimeout(() => {
      setShowEmailForm(false);
      setEmailSubmitted(false);
      setEmail('');
    }, 2000);
  };

  const handleExportPDF = () => {
    // TODO: Implement PDF export using html2canvas + jsPDF
    alert('Export PDF - Coming soon! Aceasta funcție va genera un PDF cu întreg roadmap-ul.');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Sticky Progress Bar */}
      <div className="sticky top-0 z-40 bg-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="text-sm font-semibold text-gray-900">Progress Roadmap</h3>
              <p className="text-xs text-gray-600">
                {completedMilestones} din {totalMilestones} milestones completate
              </p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-blue-600">
                {progressPercent.toFixed(0)}%
              </p>
            </div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div
              className="bg-gradient-to-r from-blue-500 to-indigo-600 h-3 rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div
        data-section="hero"
        className={`container mx-auto px-4 py-12 transition-all duration-1000 ${
          visibleSections.has('hero') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            {roadmapData.headline}
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-8">
            {roadmapData.subheadline}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={handleExportPDF}
              className="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download PDF
            </button>

            <button
              onClick={() => setShowEmailForm(!showEmailForm)}
              className="px-6 py-3 bg-white border-2 border-blue-600 hover:bg-blue-50 text-blue-600 font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              Notify Me
            </button>

            {/* Share Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleShare('linkedin')}
                className="p-3 bg-[#0077b5] hover:bg-[#006399] text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                aria-label="Share on LinkedIn"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </button>

              <button
                onClick={() => handleShare('twitter')}
                className="p-3 bg-[#1DA1F2] hover:bg-[#1a8cd8] text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                aria-label="Share on Twitter"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </button>

              <button
                onClick={() => handleShare('facebook')}
                className="p-3 bg-[#4267B2] hover:bg-[#365899] text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                aria-label="Share on Facebook"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </button>
            </div>
          </div>

          {/* Email Form */}
          {showEmailForm && (
            <div className="mt-6 max-w-md mx-auto animate-slideDown">
              <form onSubmit={handleEmailSubmit} className="bg-white p-6 rounded-xl shadow-lg border-2 border-blue-200">
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  Primește update-uri când atingem milestones
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  Te anunțăm când completăm fiecare milestone important.
                </p>
                {emailSubmitted ? (
                  <div className="flex items-center justify-center gap-2 text-green-600 font-semibold">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Mulțumim! Te-ai înscris cu succes.
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="email@example.com"
                      className="flex-1 px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                      required
                    />
                    <button
                      type="submit"
                      className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
                    >
                      Subscribe
                    </button>
                  </div>
                )}
              </form>
            </div>
          )}
        </div>
      </div>

      {/* Timeline */}
      <div className="container mx-auto px-4 pb-16">
        {roadmapData.years.map((yearData, yearIdx) => (
          <div
            key={yearData.year}
            data-section={`year-${yearData.year}`}
            className={`mb-16 transition-all duration-1000 delay-${yearIdx * 100} ${
              visibleSections.has(`year-${yearData.year}`) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {/* Year Header */}
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-8 py-3 rounded-2xl shadow-lg">
                <h2 className="text-3xl font-bold">{yearData.year}</h2>
              </div>
              <div className="flex-1 h-1 bg-gradient-to-r from-blue-600 to-transparent rounded-full" />
            </div>

            {/* Quarters Grid */}
            <div
              ref={yearIdx === 0 ? timelineRef : null}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {yearData.quarters.map((quarter) => (
                <RoadmapCard
                  key={quarter.id}
                  quarter={quarter}
                  year={yearData.year}
                  onMilestoneClick={handleMilestoneClick}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-lg font-semibold mb-2">
            Transparent. Ambițios. Realist.
          </p>
          <p className="text-gray-400 text-sm">
            Roadmap MESTR 2026-2028 • Actualizat în timp real
          </p>
        </div>
      </div>

      {/* Milestone Modal */}
      {selectedMilestone && selectedQuarter && (
        <MilestoneModal
          milestone={selectedMilestone}
          quarter={selectedQuarter}
          onClose={() => {
            setSelectedMilestone(null);
            setSelectedQuarter(null);
          }}
        />
      )}
    </div>
  );
}

export default Roadmap;
