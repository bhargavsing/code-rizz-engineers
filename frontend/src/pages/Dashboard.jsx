import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { ArrowLeft, Phone } from 'lucide-react';

function Dashboard() {
  const [backendMessage, setBackendMessage] = useState('');
  
  // Local active color theme resolution
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      const theme = document.documentElement.getAttribute('data-theme') || 'dark';
      return theme === 'dark';
    }
    return true;
  });

  // Listen for navbar-driven data theme mutations dynamically
  useEffect(() => {
    const observer = new MutationObserver(() => {
      const theme = document.documentElement.getAttribute('data-theme');
      setIsDark(theme === 'dark');
    });
    
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const fetchBackendData = async () => {
      try {
        const response = await fetch('http://localhost:5000/');
        const data = await response.json();
        setBackendMessage(data.message);
      } catch (error) {
        console.error('Error fetching from backend:', error);
        setBackendMessage('Backend not connected');
      }
    };

    fetchBackendData();
  }, []);

  useEffect(() => {
    const script = document.createElement('script');
    script.defer = true;
    script.id = 'razorpay-embed-btn-js';
    script.src = 'https://cdn.razorpay.com/static/embed_btn/bundle.js';
    document.body.appendChild(script);

    return () => {
      const existingScript = document.getElementById('razorpay-embed-btn-js');
      if (existingScript) {
        document.body.removeChild(existingScript);
      }
    };
  }, []);

  // Theme variable definitions mapping directly to your pinkish overlay styles
  const dynamicBgColor = isDark ? '#050c08' : '#fff1f2'; 
  const panelBgColor = isDark ? 'rgba(10, 18, 14, 0.4)' : 'rgba(255, 255, 255, 0.45)';
  const borderPalette = isDark ? 'rgba(255, 255, 255, 0.05)' : '#ffe4e6';
  const textMain = isDark ? '#ffffff' : '#0f172a';
  const textMuted = isDark ? 'rgba(255, 255, 255, 0.65)' : '#475569';
  const pinkAccent = '#db2777'; // Premium vibrant matching deep pink

  return (
    <div 
      className="relative min-h-screen overflow-hidden px-6 py-32 sm:px-8 lg:px-12 transition-colors duration-300"
      style={{ backgroundColor: dynamicBgColor }}
    >
      {/* Glow Overlay - Changed green flare tracking to a rich premium pinkish blur flare */}
      <div 
        className="absolute inset-0 transition-opacity duration-300 pointer-events-none" 
        style={{
          background: isDark
            ? 'radial-gradient(circle at top left, rgba(219, 39, 119, 0.12), transparent 45%)'
            : 'radial-gradient(circle at top left, rgba(219, 39, 119, 0.15), transparent 40%)',
        }} 
      />

      {/* Main Framework Control Card Box Container */}
      <div 
        className="relative mx-auto max-w-6xl rounded-[40px] border p-8 shadow-[0_40px_120px_rgba(0,0,0,0.25)] backdrop-blur-md transition-all duration-300"
        style={{
          borderColor: borderPalette,
          backgroundColor: panelBgColor,
          outline: '1px solid transparent'
        }}
      >
        <div className="mb-4">
          <button 
            onClick={() => window.history.back()} 
            className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition hover:-translate-y-0.5"
            style={{
              backgroundColor: isDark ? 'rgba(255, 255, 255, 0.04)' : '#ffffff',
              color: textMain,
              borderColor: borderPalette,
              borderWidth: '1px'
            }}
          >
            <ArrowLeft size={16} style={{ color: pinkAccent }} />
            Back
          </button>
        </div>

        <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div 
            className="mb-6 inline-flex items-center gap-3 rounded-full border px-4 py-2 text-sm font-medium tracking-wide shadow-sm"
            style={{
              borderColor: borderPalette,
              backgroundColor: isDark ? 'rgba(255, 255, 255, 0.02)' : '#ffffff',
              color: pinkAccent,
            }}
          >
            Dashboard Preview - {backendMessage}
          </div>
          <h1 
            className="text-4xl font-black tracking-[-0.04em] sm:text-5xl"
            style={{ color: textMain }}
          >
            Your learning engine in one premium control center
          </h1>
          <p 
            className="mt-5 max-w-3xl text-base leading-8 sm:text-lg"
            style={{ color: textMuted }}
          >
            Track progress, review interview simulations, and explore personalised study paths built for high performers. Everything you need to stay ahead is designed with futuristic clarity and effortless motion.
          </p>
        </motion.div>

        {/* Informational Grid Rows */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            { title: 'Real-time score', value: '84%', note: 'Interview readiness' },
            { title: 'Active streak', value: '12 days', note: 'Consistency growth' },
            { title: 'Top skills', value: 'React, DSA, System Design', note: 'Skill focus' },
          ].map((item) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="rounded-[24px] border p-6 backdrop-blur-sm"
              style={{
                borderColor: borderPalette,
                backgroundColor: isDark ? 'rgba(255, 255, 255, 0.02)' : 'rgba(255, 255, 255, 0.5)',
              }}
            >
              <p 
                className="text-sm font-bold uppercase tracking-[0.26em]"
                style={{ color: pinkAccent }}
              >{item.title}</p>
              <p 
                className="mt-4 text-3xl font-semibold"
                style={{ color: textMain }}
              >{item.value}</p>
              <p 
                className="mt-2 text-sm"
                style={{ color: textMuted }}
              >{item.note}</p>
            </motion.div>
          ))}
        </div>

        {/* Lower Core Action Grid Sections */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="rounded-[24px] border p-6 backdrop-blur-sm"
            style={{
              borderColor: borderPalette,
              backgroundColor: isDark ? 'rgba(255, 255, 255, 0.02)' : 'rgba(255, 255, 255, 0.5)',
            }}
          >
            <p 
              className="text-sm font-bold uppercase tracking-[0.26em]"
              style={{ color: pinkAccent }}
            >Current Course</p>
            <p 
              className="mt-4 text-2xl font-semibold"
              style={{ color: textMain }}
            >Spring Boot Course 0 to 100</p>
            <p 
              className="mt-2 text-sm"
              style={{ color: textMuted }}
            >Your purchased premium course. Access all lessons and materials.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="rounded-[24px] border p-6 backdrop-blur-sm"
            style={{
              borderColor: borderPalette,
              backgroundColor: isDark ? 'rgba(255, 255, 255, 0.02)' : 'rgba(255, 255, 255, 0.5)',
            }}
          >
            <p 
              className="text-sm font-bold uppercase tracking-[0.26em]"
              style={{ color: pinkAccent }}
            >Book a Call</p>
            <p 
              className="mt-4 text-lg font-semibold"
              style={{ color: textMain }}
            >Schedule a personalized mentoring session</p>
            <p 
              className="mt-2 text-sm"
              style={{ color: textMuted }}
            >Get 1-on-1 guidance from our experts. ₹999 for 30 minutes.</p>
            <div className="mt-4">
              <div 
                className="razorpay-embed-btn" 
                data-url="https://pages.razorpay.com/plink_Sna7fAKs175FKu" 
                data-text="Book a Call - ₹999" 
                data-color={pinkAccent} 
                data-size="large"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;