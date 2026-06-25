import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; 
import { ArrowLeft, BookOpen, PlayCircle } from 'lucide-react';
import coursesData from '../data/courses';

function Courses() {
  const [backendStatus, setBackendStatus] = useState('Checking...');
  const navigate = useNavigate(); 

  // Read the immediate dynamic theme state dictated by the Navbar configuration
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      const theme = document.documentElement.getAttribute('data-theme') || 'dark';
      return theme === 'dark';
    }
    return true;
  });

  // Track real-time navbar configuration changes
  useEffect(() => {
    const observer = new MutationObserver(() => {
      const theme = document.documentElement.getAttribute('data-theme');
      setIsDark(theme === 'dark');
    });
    
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const checkBackend = async () => {
      try {
        const response = await fetch('http://localhost:5000/');
        if (response.ok) {
          setBackendStatus('Backend Connected');
        } else {
          setBackendStatus('Backend Error');
        }
      } catch (error) {
        setBackendStatus('Backend Not Connected');
      }
    };
    checkBackend();
  }, []);

  // System Theme Mapping (Removed forced hardcoding, now shifts accurately based on navbar toggle)
  const pageBg = isDark ? '#050c08' : '#fff1f2';
  const cardBg = isDark ? 'rgba(10, 18, 14, 0.4)' : '#ffffff';
  const borderPalette = isDark ? 'rgba(255, 255, 255, 0.05)' : '#ffe4e6';
  const textPrimary = isDark ? '#ffffff' : '#0f172a';
  const textSecondary = isDark ? 'rgba(255, 255, 255, 0.65)' : '#475569';
  const accentColor = isDark ? '#10b981' : '#db2777'; // Green (Dark) vs Pink (Light)
  const accentBadgeBg = isDark ? 'rgba(16, 185, 129, 0.1)' : '#fce7f3';

  return (
    <>
      <div
        className="relative min-h-screen overflow-hidden px-6 pt-32 pb-32 sm:px-8 lg:px-12 transition-colors duration-300 font-sans"
        style={{
          backgroundColor: pageBg,
          color: textPrimary,
        }}
      >
        {/* Isolated Scrollbar Overrides for the Inner Cards */}
        <style>{`
          .custom-scrollbar::-webkit-scrollbar { width: 5px; }
          .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
          .custom-scrollbar::-webkit-scrollbar-thumb { background: ${accentColor}25; border-radius: 9999px; }
          .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: ${accentColor}40; }
        `}</style>

        {/* Ambient Structural Lighting Aura Glow Layer matching the active mode */}
        <div 
          className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0 transition-all duration-300" 
          style={{
            background: isDark 
              ? 'radial-gradient(circle at top left, rgba(16, 185, 129, 0.08), transparent 50%)'
              : 'radial-gradient(circle at top left, rgba(244, 63, 94, 0.12), transparent 50%)',
          }} 
        />

        {/* Ultra-Wide Frame Container */}
        <div className="relative mx-auto max-w-[100rem] space-y-12 z-10">
          
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Navigates back home */}
            <div className="mb-6">
              <button
                onClick={() => navigate('/')}
                className="group flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold border shadow-sm transition-all duration-200 hover:opacity-90 backdrop-blur-sm"
                style={{
                  backgroundColor: isDark ? 'rgba(255, 255, 255, 0.02)' : '#ffffff',
                  color: textPrimary,
                  borderColor: borderPalette,
                }}
              >
                <ArrowLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" style={{ color: accentColor }} /> 
                <span>Back to Home</span>
              </button>
            </div>

            <span 
              className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors duration-300"
              style={{ backgroundColor: accentBadgeBg, borderColor: borderPalette, color: accentColor }}
            >
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: accentColor }} />
              Active Learning Portal - {backendStatus}
            </span>

            <h1
              className="mt-4 text-4xl font-black tracking-tight sm:text-6xl lg:text-7xl leading-none"
              style={{ color: textPrimary }}
            >
              Choose your premium path
            </h1>
            <p className="mt-5 max-w-5xl text-lg sm:text-xl font-medium leading-relaxed" style={{ color: textSecondary }}>
              Flexible plans for learners and interviewers. Click on any card to view detailed course contents.
            </p>
          </motion.div>

          {/* Cards Display Grid layout alignment */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 pt-6">
            {coursesData.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: index * 0.1 }}
                onClick={() => navigate(`/courses/${plan.id}`)} 
                className="relative rounded-[32px] border p-8 flex flex-col justify-between transition-all duration-300 hover:scale-[1.015] shadow-md cursor-pointer backdrop-blur-sm"
                style={{
                  borderColor: plan.isPopular ? accentColor : borderPalette,
                  backgroundColor: cardBg,
                  boxShadow: plan.isPopular ? `0 10px 30px -10px ${accentColor}25` : 'rgba(0, 0, 0, 0.02) 0px 4px 12px',
                }}
              >
                {plan.isPopular && (
                  <span 
                    className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-[10px] font-black tracking-widest uppercase shadow-md text-white transition-colors duration-300"
                    style={{ backgroundColor: accentColor }}
                  >
                    Most Popular
                  </span>
                )}

                <div className="flex flex-col flex-grow">
                  <div className="mb-6 flex flex-col gap-2">
                    <p className="text-2xl font-black tracking-tight" style={{ color: textPrimary }}>
                      {plan.name}
                    </p>
                    {plan.price && (
                      <div className="flex items-baseline gap-1 mt-1">
                        <span
                          className="text-3xl font-black tracking-tight"
                          style={{ color: textPrimary }}
                        >
                          {plan.price}
                        </span>
                        <span className="text-xs font-semibold" style={{ color: textSecondary }}>/ full access</span>
                      </div>
                    )}
                  </div>

                  <div className="w-full h-[1px] mb-5" style={{ backgroundColor: borderPalette }} />

                  {/* Clean Content Lists */}
                  <div className="max-h-64 overflow-y-auto pr-2 custom-scrollbar flex-grow mb-6">
                    <ul className="space-y-3.5 text-sm font-medium">
                      {plan.features.map((feature, fIdx) => (
                        <li
                          key={fIdx}
                          style={{ color: textSecondary }}
                          className="leading-relaxed"
                        >
                          {feature.startsWith('🔥') || feature.startsWith('📚') || feature.startsWith('💻') ? (
                            <span 
                              className="font-black block mt-4 mb-1.5 tracking-wide text-[11px] uppercase transition-colors duration-300"
                              style={{ color: accentColor }}
                            >
                              {feature}
                            </span>
                          ) : (
                            feature
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Bottom Card Action Target Button Controls */}
                <div className="mt-4 flex justify-center">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation(); 
                      window.open(plan.link, '_blank', 'noopener,noreferrer');
                    }}
                    className="w-full py-4 rounded-2xl font-black uppercase tracking-widest text-xs transition-all active:scale-95 text-white shadow-md hover:opacity-90"
                    style={{ backgroundColor: accentColor, border: 'none' }}
                  >
                    {plan.buttonText || 'Pay Now'}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.section
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: coursesData.length * 0.1 }}
            className="rounded-[32px] border p-8 shadow-md backdrop-blur-sm"
            style={{
              borderColor: borderPalette,
              backgroundColor: cardBg,
              boxShadow: 'rgba(0, 0, 0, 0.02) 0px 4px 12px',
            }}
          >
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-3xl">
                <span
                  className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-bold uppercase tracking-wider"
                  style={{ backgroundColor: accentBadgeBg, borderColor: borderPalette, color: accentColor }}
                >
                  <BookOpen size={14} /> Free learning
                </span>
                <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl" style={{ color: textPrimary }}>
                  Start with free Spring Boot lessons
                </h2>
                <p className="mt-3 text-base font-medium leading-relaxed" style={{ color: textSecondary }}>
                  Watch the free course library before choosing a premium track.
                </p>
              </div>

              <button
                type="button"
                onClick={() => navigate('/welcome-video')}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-4 text-xs font-black uppercase tracking-widest text-white shadow-md transition-all hover:opacity-90 active:scale-95 sm:w-auto"
                style={{ backgroundColor: accentColor, border: 'none' }}
              >
                <PlayCircle size={16} />
                Open Free Section
              </button>
            </div>
          </motion.section>
        </div>
      </div>
    </>
  );
}

export default Courses;
