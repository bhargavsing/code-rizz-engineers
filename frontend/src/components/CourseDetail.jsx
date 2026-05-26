import { motion } from 'framer-motion';
import { useState } from 'react';
import { ArrowLeft, BookOpen, Layers, Clock, ShieldCheck, CheckCircle2, Sun, Moon } from 'lucide-react';

function CourseDetail({ course, onBack, onPay }) {
  // Local state to manage theme flipping dynamically
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Dynamic Theme Palette Matrix
  const theme = {
    bg: isDarkMode ? '#070a13' : '#ffffff',
    textMain: isDarkMode ? '#f8fafc' : '#0f172a',
    textMuted: isDarkMode ? '#94a3b8' : '#475569',
    cardBg: isDarkMode ? 'linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0.01) 100%)' : '#f8fafc',
    cardBorder: isDarkMode ? 'rgba(255, 255, 255, 0.06)' : '#e2e8f0',
    accentColor: '#10b981', // Vibrant Green Brand Anchor
    accentBg: isDarkMode ? 'rgba(16, 185, 129, 0.08)' : '#f0fdf4',
    accentBorder: isDarkMode ? 'rgba(16, 185, 129, 0.15)' : '#bbf7d0',
    navBtnBg: isDarkMode ? 'rgba(255, 255, 255, 0.04)' : '#f1f5f9',
    navBtnText: isDarkMode ? '#ffffff' : '#1e293b',
  };

  return (
    <div 
      className="relative min-h-screen px-6 pt-10 pb-32 sm:px-8 lg:px-12 transition-colors duration-500 overflow-hidden"
      style={{
        backgroundColor: theme.bg,
        color: theme.textMain,
      }}
    >
      {/* Premium 3D Isometric Background Geometric Layer Elements */}
      <div className="absolute inset-0 pointer-events-none opacity-30 select-none">
        <div 
          className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full blur-[140px] transition-all duration-700" 
          style={{ background: isDarkMode ? 'rgba(16, 185, 129, 0.12)' : 'rgba(16, 185, 129, 0.15)' }} 
        />
        <div 
          className="absolute bottom-[-5%] left-[-5%] w-[500px] h-[500px] rounded-full blur-[120px] transition-all duration-700" 
          style={{ background: isDarkMode ? 'rgba(82, 143, 240, 0.06)' : 'rgba(82, 143, 240, 0.08)' }} 
        />
        {/* Subtle high-tech background layout mesh pattern lines */}
        <div 
          className="absolute inset-0" 
          style={{ 
            backgroundImage: isDarkMode 
              ? 'linear-gradient(rgba(255,255,255,0.01) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.01) 1px, transparent 1px)'
              : 'linear-gradient(rgba(16,185,129,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(16,185,129,0.02) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
            transform: 'perspective(500px) rotateX(60deg) translateY(-100px)',
            opacity: 0.7
          }} 
        />
      </div>

      {/* Widened full-page canvas space wrapper */}
      <div className="relative mx-auto max-w-7xl space-y-14 z-10">
        
        {/* Navigation Action Bar & Dynamic Theme Toggle */}
        <div className="flex justify-between items-center">
          <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
            <button 
              onClick={onBack}
              className="flex items-center gap-2 rounded-full px-7 py-3 text-sm font-black transition-all shadow-md border hover:-translate-y-0.5 active:translate-y-0"
              style={{
                backgroundColor: theme.navBtnBg,
                color: theme.navBtnText,
                borderColor: theme.cardBorder
              }}
            >
              <ArrowLeft size={16} /> BACK TO PATHWAYS
            </button>
          </motion.div>

          {/* Theme Switcher Button according to user requirements */}
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="flex items-center gap-2 rounded-full px-6 py-3 text-xs font-black tracking-widest uppercase transition-all border shadow-md hover:-translate-y-0.5"
            style={{
              background: theme.cardBg,
              borderColor: theme.cardBorder,
              color: theme.textMain
            }}
          >
            {isDarkMode ? (
              <>
                <Sun size={14} className="text-amber-400" /> LIGHT THEME
              </>
            ) : (
              <>
                <Moon size={14} className="text-emerald-600" /> DARK THEME
              </>
            )
            }
          </motion.button>
        </div>

        {/* Master Course Meta Section Header — Bigger Typography Scale */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <span 
            className="inline-block px-6 py-2 rounded-full text-xs font-black tracking-widest uppercase border backdrop-blur-md shadow-sm"
            style={{
              backgroundColor: theme.accentBg,
              borderColor: theme.accentBorder,
              color: theme.accentColor
            }}
          >
            Active Training Syllabus
          </span>
          
          {/* Bigger high-converting header layout */}
          <h1 className="text-5xl font-black tracking-tight sm:text-7xl lg:text-8xl mt-2 leading-[0.95] text-transparent bg-clip-text bg-gradient-to-br from-current via-current to-emerald-500/80">
            {course.name}
          </h1>
          
          <p className="text-xl sm:text-2xl lg:text-3xl font-medium max-w-5xl leading-relaxed opacity-90" style={{ color: theme.textMuted }}>
            {course.tagline}
          </p>
          
          {/* Quick Metrics Indicators Grid Bar — Bigger Text Layouts */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-6">
            <div className="p-7 rounded-3xl border flex items-center gap-5 shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-[1.02]" style={{ background: theme.cardBg, borderColor: theme.cardBorder }}>
              <div className="p-3.5 rounded-2xl bg-emerald-500/10"><Clock className="text-emerald-500 flex-shrink-0" size={28} /></div>
              <div>
                <p className="text-xs uppercase tracking-wider font-black opacity-40">Timeline</p>
                <p className="text-lg font-black mt-0.5">{course.duration}</p>
              </div>
            </div>
            <div className="p-7 rounded-3xl border flex items-center gap-5 shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-[1.02]" style={{ background: theme.cardBg, borderColor: theme.cardBorder }}>
              <div className="p-3.5 rounded-2xl bg-emerald-500/10"><Layers className="text-emerald-500 flex-shrink-0" size={28} /></div>
              <div>
                <p className="text-xs uppercase tracking-wider font-black opacity-40">Structure</p>
                <p className="text-lg font-black mt-0.5">{course.totalModules}</p>
              </div>
            </div>
            <div className="p-7 rounded-3xl border flex items-center gap-5 shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-[1.02] col-span-2 sm:col-span-1" style={{ background: theme.accentBg, borderColor: theme.accentBorder }}>
              <div className="p-3.5 rounded-2xl bg-emerald-500/20"><ShieldCheck className="text-emerald-500 flex-shrink-0" size={28} /></div>
              <div>
                <p className="text-xs uppercase tracking-wider font-black" style={{ color: theme.accentColor }}>Gateway</p>
                <p className="text-lg font-black mt-0.5">100% Secure Verified</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Dynamic Syllabus Curriculum Breakdown Rendering Section — 3D Isomorphic Depth Effect Cards */}
        <div className="space-y-8 pt-6">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight flex items-center gap-3">
            <BookOpen size={32} className="text-emerald-500" /> Complete Training Curriculum
          </h2>

          <div className="grid gap-8 md:grid-cols-2 perspective-[1200px]">
            {course.syllabus && course.syllabus.map((module, mIdx) => (
              <motion.div 
                key={mIdx}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: mIdx * 0.08 }}
                className="p-8 sm:p-10 rounded-[32px] border transition-all duration-500 shadow-xl flex flex-col justify-between backdrop-blur-md transform hover:rotate-x-[2deg] hover:-rotate-y-[2deg] hover:-translate-y-2 hover:shadow-[0_30px_60px_rgba(16,185,129,0.12)]"
                style={{ background: theme.cardBg, borderColor: theme.cardBorder }}
              >
                <div>
                  {/* Bigger font size for modules titles */}
                  <h3 className="text-lg font-black uppercase tracking-wider mb-6 flex items-center gap-3" style={{ color: theme.accentColor }}>
                    <span className="w-3 h-3 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20" /> {module.title}
                  </h3>
                  <div className="w-full h-[1px] bg-emerald-500/10 mb-6" />
                  <ul className="space-y-4">
                    {module.topics.map((topic, tIdx) => (
                      <li key={tIdx} className="flex items-start gap-4 text-base sm:text-lg leading-relaxed">
                        <CheckCircle2 size={22} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                        <span className="font-semibold opacity-90">{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Absolute Value Action Floating Footer Area — Extra Bold Typography */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="p-8 sm:p-10 rounded-[36px] border flex flex-col lg:flex-row justify-between items-center gap-8 shadow-2xl backdrop-blur-xl"
          style={{ 
            borderColor: theme.accentBorder,
            background: isDarkMode 
              ? 'linear-gradient(135deg, rgba(16, 185, 129, 0.06) 0%, rgba(7, 10, 19, 0.8) 100%)' 
              : 'linear-gradient(135deg, #f0fdf4 0%, #f8fafc 100%)'
          }}
        >
          <div className="text-center lg:text-left space-y-1">
            <p className="text-xs sm:text-sm uppercase tracking-widest font-black opacity-50">Instant Enrollment Access Package</p>
            <div className="flex flex-col sm:flex-row items-center lg:items-baseline justify-center lg:justify-start gap-2.5">
              {/* Massive prominent price tag text sizing */}
              <span className="text-5xl sm:text-6xl font-black tracking-tight">{course.price}</span>
              <span className="text-sm sm:text-base font-black opacity-70">All-inclusive instant platform access token</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onPay(course.link)}
            className="w-full lg:w-auto px-16 py-5 rounded-2xl font-black uppercase tracking-widest text-xs transition-all active:scale-95 text-white shadow-2xl hover:brightness-105 hover:-translate-y-0.5"
            style={{ 
              backgroundColor: theme.accentColor,
              boxShadow: '0 10px 30px -5px rgba(16, 185, 129, 0.4)'
            }}
          >
            Unlock Course Workspace
          </button>
        </motion.div>
      </div>
    </div>
  );
}

export default CourseDetail;