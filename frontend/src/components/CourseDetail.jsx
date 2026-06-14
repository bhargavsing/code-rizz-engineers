<<<<<<< HEAD
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom'; 
import {
  ArrowLeft, BookOpen, Layers, Clock, ShieldCheck,
  CheckCircle2, Play, ChevronDown, MonitorPlay
} from 'lucide-react';
import coursesData from '../data/courses'; 
import LoadingScreen from './LoadingScreen';

function CourseDetail() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const course = coursesData.find(c => c.id === courseId);

  const [openModule, setOpenModule] = useState(0);
  const [hasAccess, setHasAccess] = useState(false);
  const [accessLoading, setAccessLoading] = useState(true);
  const [accessError, setAccessError] = useState('');
  const [paymentId, setPaymentId] = useState('');
  const [verifyMessage, setVerifyMessage] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [completedLessons, setCompletedLessons] = useState([]);

  const API_AUTH_URL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    ? 'http://localhost:5000/api/auth'
    : 'https://coderizzengineers12.onrender.com/api/auth';

  const API_PAYMENT_URL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    ? 'http://localhost:5000/api/payment'
    : 'https://coderizzengineers12.onrender.com/api/payment';

  const API_COURSE_PROGRESS_URL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    ? 'http://localhost:5000/api/course-progress'
    : 'https://coderizzengineers12.onrender.com/api/course-progress';

  useEffect(() => {
    axios.defaults.withCredentials = true;

    const checkAccess = async () => {
      if (!courseId) return;

      setAccessLoading(true);
      setAccessError('');

      try {
        const response = await axios.get(`${API_AUTH_URL}/purchases/${courseId}`);
        if (response.data.success) {
          setHasAccess(response.data.hasAccess);
        } else {
          setHasAccess(false);
          setAccessError(response.data.message || 'Unable to verify course access');
        }
      } catch (err) {
        setHasAccess(false);
        setAccessError(err.response?.data?.message || 'Access denied. Please purchase the course to continue.');
      } finally {
        setAccessLoading(false);
      }
    };

    checkAccess();
  }, [courseId, API_AUTH_URL]);

  useEffect(() => {
    if (!hasAccess || !courseId) return;

    const fetchCourseProgress = async () => {
      try {
        const response = await axios.get(`${API_COURSE_PROGRESS_URL}/${courseId}`);
        setCompletedLessons(response.data.completedLessons || []);
      } catch (error) {
        console.error('Unable to load course progress:', error);
      }
    };

    fetchCourseProgress();
  }, [hasAccess, courseId, API_COURSE_PROGRESS_URL]);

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

  if (accessLoading) {
    return <LoadingScreen />;
  }

  if (!hasAccess) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center gap-8 bg-slate-50 text-slate-900 px-4 py-16 font-sans">
        <div className="w-full max-w-3xl rounded-[32px] border border-slate-200 bg-white p-10 shadow-xl">
          <div className="mb-6 text-center">
            <p className="text-sm uppercase tracking-[0.28em] text-pink-600">Protected Course</p>
            <h1 className="mt-4 text-3xl font-bold text-slate-900">Purchase Required</h1>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              This course is available only to enrolled learners. You must complete the payment before you can access the full course syllabus and videos.
            </p>
          </div>

          <div className="space-y-4">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 px-6 py-5">
              <p className="text-sm font-semibold text-slate-700">Course</p>
              <p className="mt-2 text-xl font-bold text-slate-900">{course.name}</p>
              <p className="mt-1 text-sm text-slate-500">{course.tagline}</p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-slate-50 px-6 py-5">
              <p className="text-sm font-semibold text-slate-700">Access Check</p>
              <p className="mt-2 text-sm text-slate-600">{accessError || 'Please purchase this course to unlock access.'}</p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href={course.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex justify-center rounded-full bg-pink-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-pink-500"
              >
                Buy this course
              </a>
              <button
                onClick={() => navigate('/courses')}
                className="inline-flex justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                Back to course list
              </button>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-slate-50 px-6 py-5">
              <p className="text-sm font-semibold text-slate-700">Already paid?</p>
              <p className="mt-2 text-sm text-slate-600">
                If you have already paid and your course is still locked, enter your Razorpay payment ID below to verify your purchase.
              </p>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
                <input
                  type="text"
                  value={paymentId}
                  onChange={(e) => setPaymentId(e.target.value)}
                  placeholder="Enter Razorpay Payment ID"
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-pink-500"
                />
                <button
                  onClick={async () => {
                    if (!paymentId) {
                      setVerifyMessage('Please enter a payment ID first.');
                      return;
                    }
                    setVerifying(true);
                    setVerifyMessage('');
                    try {
                      const response = await axios.post(
                        `${API_PAYMENT_URL}/confirm`,
                        { courseId, paymentId },
                        { withCredentials: true },
                      );
                      if (response.data.success) {
                        setHasAccess(true);
                        setVerifyMessage('Purchase verified successfully. You now have access.');
                      } else {
                        setVerifyMessage(response.data.message || 'Unable to verify payment.');
                      }
                    } catch (error) {
                      setVerifyMessage(error.response?.data?.message || 'Payment verification failed.');
                    } finally {
                      setVerifying(false);
                    }
                  }}
                  className="inline-flex justify-center rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
                >
                  {verifying ? 'Verifying…' : 'Verify purchase'}
                </button>
              </div>
              {verifyMessage && <p className="mt-3 text-sm text-slate-600">{verifyMessage}</p>}
            </div>
          </div>
        </div>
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

  const toggleLessonCompletion = async (event, lessonId) => {
    event.stopPropagation();
    const wasCompleted = completedLessons.includes(lessonId);

    setCompletedLessons((current) => (
      wasCompleted ? current.filter((id) => id !== lessonId) : [...current, lessonId]
    ));

    try {
      const response = await axios.post(`${API_COURSE_PROGRESS_URL}/toggle`, {
        courseId,
        lessonId,
      });
      setCompletedLessons(response.data.completedLessons || []);
    } catch (error) {
      setCompletedLessons((current) => (
        wasCompleted ? [...current, lessonId] : current.filter((id) => id !== lessonId)
      ));
      console.error('Unable to update course progress:', error);
    }
  };

  const totalLessons = course.syllabus?.reduce(
    (total, module) => total + (module.lectures?.length || 0),
    0
  ) || 0;
  const courseProgressPercentage = totalLessons
    ? Math.round((completedLessons.length / totalLessons) * 100)
    : 0;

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
=======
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
>>>>>>> varun-changes
  };

  return (
    <div 
<<<<<<< HEAD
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
          <section aria-label="Course Metadata Overview" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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

            <div style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border-color)' }} className="p-6 rounded-2xl border shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-bold uppercase tracking-wider opacity-60">Your Progress</p>
                <p className="font-bold" style={{ color: 'var(--accent-color)' }}>{courseProgressPercentage}%</p>
              </div>
              <div className="mt-4 h-2 overflow-hidden rounded-full" style={{ backgroundColor: 'var(--page-bg)' }}>
                <div className="h-full rounded-full" style={{ width: `${courseProgressPercentage}%`, backgroundColor: 'var(--accent-color)' }} />
              </div>
              <p className="mt-3 text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                {completedLessons.length} of {totalLessons} lessons complete
              </p>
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
                            {module.lectures?.map((lecture, i) => {
                              const lessonId = `${index}-${i}`;
                              const isLessonCompleted = completedLessons.includes(lessonId);
                              return (
                              
                              /* Height-Optimized Clickable Lesson Row */
                              <div
                                key={i}
                                role="listitem"
                                onClick={() => handleLectureClick(lecture)}
                                className="w-full flex cursor-pointer items-center justify-between px-8 py-5 text-left group/item active:scale-[0.998] focus:outline-none transition-all hover:bg-[var(--row-hover)] focus:bg-[var(--row-hover)]"
                              >
                                <div className="flex items-center gap-4 min-w-0 pr-4">
                                  <button
                                    type="button"
                                    onClick={(event) => toggleLessonCompletion(event, lessonId)}
                                    aria-label={isLessonCompleted ? 'Mark lesson incomplete' : 'Mark lesson complete'}
                                    title={isLessonCompleted ? 'Mark incomplete' : 'Mark complete'}
                                    className="flex-shrink-0 transition-transform hover:scale-110"
                                  >
                                    <CheckCircle2
                                      size={19}
                                      style={{ color: isLessonCompleted ? 'var(--accent-color)' : 'var(--text-secondary)' }}
                                      className={isLessonCompleted ? 'fill-current' : 'opacity-40'}
                                    />
                                  </button>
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
                              </div>

                            )})}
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
=======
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
>>>>>>> varun-changes
    </div>
  );
}

<<<<<<< HEAD
export default CourseDetail;
=======
export default CourseDetail;
>>>>>>> varun-changes
