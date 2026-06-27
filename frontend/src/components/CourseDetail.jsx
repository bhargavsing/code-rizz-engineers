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

  // The purchase gate is intentionally light, so keep the floating navbar
  // visually aligned without replacing the visitor's saved site theme.
  useEffect(() => {
    if (!course || accessLoading || hasAccess) return;

    const root = document.documentElement;
    const previousOverride = root.getAttribute('data-navbar-theme');
    root.setAttribute('data-navbar-theme', 'light');

    return () => {
      if (previousOverride === null) {
        root.removeAttribute('data-navbar-theme');
      } else {
        root.setAttribute('data-navbar-theme', previousOverride);
      }
    };
  }, [course, accessLoading, hasAccess]);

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
    </div>
  );
}

export default CourseDetail;
