import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom'; 
import {
  ArrowLeft, BookOpen, Layers, Clock, ShieldCheck,
  CheckCircle2, Play, ChevronDown, MonitorPlay
} from 'lucide-react';
import coursesData from '../data/courses'; 

function CourseDetail() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const course = coursesData.find(c => c.id === courseId);

  const [openModule, setOpenModule] = useState(0);

  // Read the immediate dynamic theme state dictated by the Navbar configuration
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const theme = document.documentElement.getAttribute('data-theme') || 'dark';
      return theme === 'dark';
    }
    return true;
  });

  // Dynamically listen to navbar background theme state updates changing 'data-theme' on document element
  useEffect(() => {
    const observer = new MutationObserver(() => {
      const theme = document.documentElement.getAttribute('data-theme');
      setIsDarkMode(theme === 'dark');
    });

    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);

  if (!course) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center gap-6 bg-slate-50 text-slate-900 px-4 font-sans">
        <p className="text-xl font-bold tracking-tight">Course pathway not found.</p>
        <button
          onClick={() => navigate('/courses')}
          className="flex items-center gap-2 px-6 py-3 rounded-xl bg-pink-600 hover:bg-pink-500 text-white font-bold shadow-md transition-all duration-200"
        >
          <ArrowLeft size={18} /> Return to Course Catalog
        </button>
      </main>
    );
  }

  const handleLectureClick = (lecture) => {
    if (lecture.videoUrl) {
      window.open(lecture.videoUrl, '_blank', 'noopener,noreferrer');
    } else {
      console.log(`Loading structured curriculum track: "${lecture.title}"`);
    }
  };

  // Re-mappable system configurations bound automatically onto reactive local CSS attributes
  const themeStyles = isDarkMode ? {
    '--page-bg': '#050a07',         // Pure deep blackish jade void
    '--card-bg': '#0b140f',         // Slightly elevated dark green-tinted card surface
    '--card-hover': '#112219',      // Elevated active item hover layer
    '--border-color': '#162e22',    // Tactical dark green borders
    '--text-primary': '#f2fcf7',    // Crisp minty-white text
    '--text-secondary': '#7fa392',  // Soft muted sage text
    '--accent-color': '#10b981',    // Vibrant emerald/matrix green accent
    '--accent-bg': 'rgba(16, 185, 129, 0.1)',
    '--row-hover': 'rgba(16, 185, 129, 0.04)',
    '--glow-color': 'rgba(16, 185, 129, 0.07)'
  } : {
    '--page-bg': '#fff1f2',         // Warm pinkish rose layout background view
    '--card-bg': '#ffffff',         // Clean white sheet card layer
    '--card-hover': '#fff1f2',      
    '--border-color': '#ffe4e6',    
    '--text-primary': '#0f172a',    
    '--text-secondary': '#475569',  
    '--accent-color': '#db2777',    // Deep pink accent for light mode canvas
    '--accent-bg': '#fce7f3',       
    '--row-hover': 'rgba(219, 39, 119, 0.04)',
    '--glow-color': 'rgba(244, 63, 94, 0.08)'
  };

  return (
    <div 
      className="min-h-screen pt-28 pb-24 transition-colors duration-300 font-sans"
      style={{ backgroundColor: 'var(--page-bg)', color: 'var(--text-primary)', ...themeStyles }}
    >
      <main className="relative min-h-screen">
        
        {/* Background Ambient Aura Glow */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0" aria-hidden="true">
          <div 
            className="absolute top-[-15%] right-[-5%] w-[900px] h-[900px] rounded-full blur-[160px] transition-colors duration-500" 
            style={{ backgroundColor: 'var(--glow-color)' }}
          />
        </div>

        {/* Ultra-Wide Frame Container */}
        <div className="relative mx-auto max-w-[100rem] px-4 sm:px-8 lg:px-12 pt-8 space-y-12 z-10">
          
          {/* Top Bar Utilities */}
          <nav className="flex justify-between items-center" aria-label="Interface Navigation">
            <button
              onClick={() => navigate('/courses')}
              style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border-color)', color: 'var(--text-secondary)' }}
              className="group flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold border shadow-sm transition-all duration-200 hover:opacity-90"
            >
              <ArrowLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" style={{ color: 'var(--accent-color)' }} /> 
              <span style={{ color: 'var(--text-primary)' }}>Back to Pathways</span>
            </button>
          </nav>

          {/* Heading Blocks */}
          <header className="space-y-6">
            <span 
              style={{ backgroundColor: 'var(--accent-bg)', borderColor: 'var(--border-color)', color: 'var(--accent-color)' }}
              className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-bold uppercase tracking-wider"
            >
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: 'var(--accent-color)' }} />
              Verified Learning Syllabus
            </span>
            <h1 className="text-4xl font-black tracking-tight sm:text-6xl lg:text-7xl leading-none" style={{ color: 'var(--text-primary)' }}>
              {course.name}
            </h1>
            <p className="text-lg sm:text-xl max-w-5xl font-medium leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {course.tagline}
            </p>
          </header>

          {/* Core Analytics Cards */}
          <section aria-label="Course Metadata Overview" className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border-color)' }} className="p-6 rounded-2xl border flex items-center gap-5 shadow-sm">
              <div style={{ backgroundColor: 'var(--page-bg)', borderColor: 'var(--border-color)', color: 'var(--accent-color)' }} className="p-4 rounded-xl border">
                <Clock size={24} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider opacity-60">Estimated Time</p>
                <p className="text-lg font-bold mt-0.5" style={{ color: 'var(--text-primary)' }}>{course.duration}</p>
              </div>
            </div>

            <div style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border-color)' }} className="p-6 rounded-2xl border flex items-center gap-5 shadow-sm">
              <div style={{ backgroundColor: 'var(--page-bg)', borderColor: 'var(--border-color)', color: 'var(--accent-color)' }} className="p-4 rounded-xl border">
                <Layers size={24} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider opacity-60">Course Density</p>
                <p className="text-lg font-bold mt-0.5" style={{ color: 'var(--text-primary)' }}>{course.totalModules} Blocks</p>
              </div>
            </div>

            <div style={{ backgroundColor: 'var(--accent-bg)', borderColor: 'var(--border-color)' }} className="p-6 rounded-2xl border flex items-center gap-5 shadow-sm">
              <div style={{ backgroundColor: 'var(--card-bg)', color: 'var(--accent-color)' }} className="p-4 rounded-xl">
                <ShieldCheck size={24} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent-color)' }}>Platform Guard</p>
                <p className="text-lg font-bold mt-0.5" style={{ color: 'var(--text-primary)' }}>Full Lifetime Access</p>
              </div>
            </div>
          </section>

          {/* Main Syllabus Interactive Panel */}
          <section className="space-y-6 pt-4">
            <div className="flex items-center justify-between border-b pb-5" style={{ borderColor: 'var(--border-color)' }}>
              <h2 className="text-2xl font-bold tracking-tight flex items-center gap-3" style={{ color: 'var(--text-primary)' }}>
                <BookOpen size={24} style={{ color: 'var(--accent-color)' }} /> Complete Training Curriculum
              </h2>
              <span className="text-sm font-bold px-3.5 py-1.5 rounded-md" style={{ backgroundColor: 'var(--accent-bg)', color: 'var(--accent-color)' }}>
                {course.syllabus?.length || 0} Modules Available
              </span>
            </div>

            {/* Modules Expansion Section */}
            <div className="space-y-4">
              {course.syllabus?.map((module, index) => {
                const isExpanded = openModule === index;
                return (
                  <article 
                    key={index} 
                    style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border-color)' }}
                    className="overflow-hidden rounded-2xl border shadow-sm transition-all duration-200"
                  >
                    {/* Generous Padding Module Accordion Trigger */}
                    <button
                      onClick={() => setOpenModule(isExpanded ? null : index)}
                      aria-expanded={isExpanded}
                      className="w-full px-8 py-6 flex justify-between items-center text-left transition duration-150 group"
                    >
                      <div className="pr-4 space-y-1">
                        <h3 className="text-lg font-bold transition-colors group-hover:opacity-80" style={{ color: 'var(--text-primary)' }}>
                          {module.title}
                        </h3>
                        <p className="text-xs flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
                          <span className="font-semibold">{module.lectures?.length || 0} Lessons</span>
                          <span>•</span>
                          <span className="font-medium transition-colors" style={{ color: 'var(--accent-color)' }}>
                            {isExpanded ? 'Collapse section' : 'Expand details'}
                          </span>
                        </p>
                      </div>
                      <ChevronDown 
                        size={20} 
                        style={{ color: isExpanded ? 'var(--accent-color)' : 'var(--text-secondary)' }}
                        className={`transition-transform duration-200 flex-shrink-0 ${isExpanded ? 'rotate-180' : ''}`} 
                      />
                    </button>

                    {/* Collapsible Lecture Drawer */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: "easeInOut" }}
                          className="border-t"
                          style={{ borderColor: 'var(--border-color)' }}
                        >
                          <div className="divide-y" style={{ borderColor: 'var(--border-color)' }} role="list">
                            {module.lectures?.map((lecture, i) => (
                              
                              /* Height-Optimized Clickable Lesson Row */
                              <button
                                key={i}
                                role="listitem"
                                onClick={() => handleLectureClick(lecture)}
                                className="w-full flex items-center justify-between px-8 py-5 text-left group/item active:scale-[0.998] focus:outline-none transition-all hover:bg-[var(--row-hover)] focus:bg-[var(--row-hover)]"
                              >
                                <div className="flex items-center gap-4 min-w-0 pr-4">
                                  <CheckCircle2 size={18} className="transition-colors flex-shrink-0 text-slate-700 dark:text-emerald-950 group-hover/item:!text-[var(--accent-color)]" />
                                  <span className="font-semibold text-base transition-colors block truncate group-hover/item:opacity-90" style={{ color: 'var(--text-primary)' }}>
                                    {lecture.title}
                                  </span>
                                </div>
                                
                                <div className="flex items-center gap-6 flex-shrink-0 text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                                  {/* Interaction Prompt Link */}
                                  <div className="flex items-center gap-1 opacity-0 group-hover/item:opacity-100 transform translate-x-1 group-hover/item:translate-x-0 transition-all duration-150" style={{ color: 'var(--accent-color)' }}>
                                    <Play size={12} className="fill-current" />
                                    <span className="font-bold uppercase tracking-wider text-[10px]">Launch</span>
                                  </div>
                                  
                                  {/* Badge Metadata Container */}
                                  <div 
                                    style={{ backgroundColor: 'var(--page-bg)', color: 'var(--text-secondary)' }} 
                                    className="flex items-center gap-1.5 px-3 py-1 rounded-md font-mono text-xs font-bold transition-colors group-hover/item:!bg-[var(--accent-bg)] group-hover/item:!text-[var(--accent-color)]"
                                  >
                                    <MonitorPlay size={13} />
                                    <span>{lecture.duration || 'Video'}</span>
                                  </div>
                                </div>
                              </button>

                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </article>
                );
              })}
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}

export default CourseDetail;