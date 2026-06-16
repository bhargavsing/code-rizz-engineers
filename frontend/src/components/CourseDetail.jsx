import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom'; 
import {
  ArrowLeft, Award, CalendarClock, CheckCircle2, ChevronDown, Clock,
  ExternalLink, FileText, LayoutDashboard, Lock, MessageCircle, Play, Users
} from 'lucide-react';
import coursesData from '../data/courses'; 
import LoadingScreen from './LoadingScreen';
import { recordCourseView } from '../services/activityService';

function CourseDetail() {
  const extensionPaymentUrl = 'https://rzp.io/rzp/vbT9GuB';
  const { courseId } = useParams();
  const navigate = useNavigate();
  const course = coursesData.find(c => c.id === courseId);

  const [openModule, setOpenModule] = useState(0);
  const [hasAccess, setHasAccess] = useState(false);
  const [accessLoading, setAccessLoading] = useState(true);
  const [accessError, setAccessError] = useState('');
  const [paymentId, setPaymentId] = useState('');
  const [extensionPaymentId, setExtensionPaymentId] = useState('');
  const [verifyMessage, setVerifyMessage] = useState('');
  const [extensionMessage, setExtensionMessage] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [extending, setExtending] = useState(false);
  const [validUntil, setValidUntil] = useState(null);
  const [completedLessons, setCompletedLessons] = useState([]);
  const [activeSection, setActiveSection] = useState('overview');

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
          setValidUntil(response.data.validUntil || null);
        } else {
          setHasAccess(false);
          setValidUntil(null);
          setAccessError(response.data.message || 'Unable to verify course access');
        }
      } catch (err) {
        setHasAccess(false);
        setValidUntil(null);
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

  useEffect(() => {
    document.documentElement.classList.add('course-detail-active');
    return () => document.documentElement.classList.remove('course-detail-active');
  }, []);

  useEffect(() => {
    if (accessLoading || hasAccess) return undefined;

    document.documentElement.setAttribute('data-navbar-theme', 'light');

    return () => {
      if (document.documentElement.getAttribute('data-navbar-theme') === 'light') {
        document.documentElement.removeAttribute('data-navbar-theme');
      }
    };
  }, [accessLoading, hasAccess]);

  useEffect(() => {
    if (hasAccess && courseId && activeSection === 'overview') {
      recordCourseView(courseId, openModule).catch(() => {});
    }
  }, [activeSection, courseId, hasAccess, openModule]);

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
                        setValidUntil(response.data.validUntil || null);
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
                  {verifying ? 'Verifyingâ€¦' : 'Verify purchase'}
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
  const lessons = course.syllabus?.flatMap((module, moduleIndex) =>
    (module.lectures || []).map((lecture, lessonIndex) => ({
      ...lecture,
      moduleIndex,
      lessonIndex,
      lessonId: `${moduleIndex}-${lessonIndex}`,
    }))
  ) || [];
  const currentLesson = lessons.find((lesson) => !completedLessons.includes(lesson.lessonId));

  const resumeLearning = () => {
    setActiveSection('overview');
    if (!currentLesson) {
      setOpenModule(0);
      return;
    }
    setOpenModule(currentLesson.moduleIndex);
    setTimeout(() => {
      document.getElementById(`lesson-${currentLesson.lessonId}`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }, 150);
  };

  const formatValidityDate = (value) => {
    if (!value) return '6 Months';

    return new Intl.DateTimeFormat('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(value));
  };

  const handleExtendValidity = async () => {
    if (!extensionPaymentId) {
      setExtensionMessage('Please enter your Razorpay payment ID first.');
      return;
    }

    setExtending(true);
    setExtensionMessage('');

    try {
      const response = await axios.post(
        `${API_PAYMENT_URL}/extend-validity`,
        { courseId, paymentId: extensionPaymentId },
        { withCredentials: true },
      );

      if (response.data.success) {
        setValidUntil(response.data.validUntil || null);
        setExtensionPaymentId('');
        setExtensionMessage(response.data.message || 'Course validity extended by 6 months.');
      } else {
        setExtensionMessage(response.data.message || 'Unable to extend validity.');
      }
    } catch (error) {
      setExtensionMessage(error.response?.data?.message || 'Unable to extend validity.');
    } finally {
      setExtending(false);
    }
  };

  const navItems = [
    { id: 'overview', label: 'Course overview', icon: LayoutDashboard },
    { id: 'materials', label: 'Materials', icon: FileText },
    { id: 'community', label: 'Community forums', icon: Users },
  ];
  const courseTheme = isDarkMode
    ? {
        '--course-page': '#050d0a',
        '--course-sidebar': '#0b1a14',
        '--course-hero-start': '#0b1a14',
        '--course-hero-end': '#123d2c',
        '--course-surface': '#0f2119',
        '--course-soft': '#142b20',
        '--course-border': '#1b4332',
        '--course-text': '#e0f2f1',
        '--course-muted': '#88a096',
        '--course-accent': '#34d399',
        '--course-accent-strong': '#10b981',
        '--course-accent-soft': 'rgba(52, 211, 153, 0.12)',
      }
    : {
        '--course-page': '#fff1f2',
        '--course-sidebar': '#ffffff',
        '--course-hero-start': '#831843',
        '--course-hero-end': '#be185d',
        '--course-surface': '#ffffff',
        '--course-soft': '#fff1f2',
        '--course-border': '#ffe4e6',
        '--course-text': '#0f172a',
        '--course-muted': '#64748b',
        '--course-accent': '#db2777',
        '--course-accent-strong': '#be185d',
        '--course-accent-soft': '#fce7f3',
      };

  return (
    <div
      className="course-workspace min-h-screen pt-24 font-sans"
      style={courseTheme}
    >
      <style>{`
        html.course-detail-active[data-theme='dark']::before { display: none; }
        .course-workspace { background: var(--course-page); color: var(--course-text); }
        .course-workspace .course-sidebar { background: var(--course-sidebar); border-color: var(--course-border); }
        .course-workspace .course-hero { background: linear-gradient(135deg, var(--course-hero-start), var(--course-hero-end)); }
        .course-workspace .course-card { background: var(--course-surface); border-color: var(--course-border); color: var(--course-text); }
        .course-workspace .course-soft { background: var(--course-soft); }
        .course-workspace .course-border { border-color: var(--course-border); }
        .course-workspace .course-text { color: var(--course-text); }
        .course-workspace .course-muted { color: var(--course-muted); }
        .course-workspace .course-accent { color: var(--course-accent); }
        .course-workspace .course-accent-bg { background: var(--course-accent-strong); color: white; }
        .course-workspace .course-accent-soft { background: var(--course-accent-soft); color: var(--course-accent); }
      `}</style>
      <div className="mx-auto grid min-h-[calc(100vh-6rem)] max-w-[100rem] lg:grid-cols-[260px_1fr]">
        <aside className="course-sidebar border-b px-4 py-5 lg:sticky lg:top-24 lg:h-[calc(100vh-6rem)] lg:border-b-0 lg:border-r lg:px-5 lg:py-7">
          <button
            onClick={() => navigate('/courses')}
            className="course-muted mb-6 flex items-center gap-2 text-sm font-semibold transition hover:opacity-70"
          >
            <ArrowLeft size={16} /> All courses
          </button>

          <div className="mb-7 hidden lg:block">
            <p className="course-accent text-xs font-bold uppercase tracking-[0.18em]">Learning workspace</p>
            <p className="course-text mt-3 line-clamp-2 text-base font-bold leading-6">{course.name}</p>
          </div>

          <nav className="flex gap-2 overflow-x-auto lg:flex-col" aria-label="Course navigation">
            {navItems.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveSection(id)}
                className={`flex min-w-max items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition ${
                  activeSection === id
                    ? 'course-accent-bg shadow-lg'
                    : 'course-muted hover:opacity-70'
                }`}
              >
                <Icon size={17} /> {label}
              </button>
            ))}
          </nav>

          <div className="course-card mt-8 hidden rounded-xl border p-4 lg:block">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="course-muted">Course progress</span>
              <span className="course-accent">{courseProgressPercentage}%</span>
            </div>
            <div className="course-soft mt-3 h-1.5 overflow-hidden rounded-full">
              <div className="course-accent-bg h-full rounded-full" style={{ width: `${courseProgressPercentage}%` }} />
            </div>
            <p className="course-muted mt-3 text-xs leading-5">
              {completedLessons.length} of {totalLessons} lessons completed
            </p>
          </div>
        </aside>

        <main className="min-w-0 px-4 py-7 sm:px-7 lg:px-10 lg:py-10">
          <div className="mx-auto max-w-6xl">
            <header className="course-hero rounded-xl p-6 text-white shadow-xl sm:p-8">
              <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
                <div className="max-w-3xl">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-white/80">
                    <Award size={14} /> Enrolled course
                  </span>
                  <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">{course.name}</h1>
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">{course.tagline}</p>
                </div>
                <button
                  onClick={resumeLearning}
                  className="course-accent-bg inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold shadow-lg transition hover:opacity-90"
                >
                  <Play size={17} fill="currentColor" />
                  {courseProgressPercentage === 100 ? 'Review course' : 'Resume learning'}
                </button>
              </div>

              <div className="mt-8 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-4">
                <div><p className="text-xs text-slate-400">Progress</p><p className="mt-1 font-bold">{courseProgressPercentage}% complete</p></div>
                <div><p className="text-xs text-slate-400">Curriculum</p><p className="mt-1 font-bold">{course.syllabus?.length || 0} modules · {totalLessons} lessons</p></div>
                <div><p className="text-xs text-white/60">Validity</p><p className="mt-1 font-bold">{formatValidityDate(validUntil)}</p></div>
              </div>
            </header>

            <section className="course-card mt-6 flex flex-col justify-between gap-5 rounded-xl border p-5 shadow-sm sm:flex-row sm:items-center">
              <div className="flex items-start gap-4">
                <span className="course-accent-soft grid h-11 w-11 shrink-0 place-items-center rounded-xl">
                  <CalendarClock size={20} />
                </span>
                <div>
                  <h2 className="course-text font-bold">Course access validity: {formatValidityDate(validUntil)}</h2>
                  <p className="course-muted mt-1 text-sm leading-6">Need more time? Extend your course access securely through Razorpay.</p>
                </div>
              </div>
              <a
                href={extensionPaymentUrl}
                target="_blank"
                rel="noreferrer"
                className="course-accent-bg inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition hover:opacity-90"
              >
                Extend validity <ExternalLink size={15} />
              </a>
            </section>

            <section className="course-card mt-4 rounded-xl border p-5 shadow-sm">
              <p className="course-text font-bold">Already paid for extension?</p>
              <p className="course-muted mt-1 text-sm leading-6">
                Enter your Razorpay payment ID to add 6 more months to this course for your account.
              </p>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
                <input
                  type="text"
                  value={extensionPaymentId}
                  onChange={(event) => setExtensionPaymentId(event.target.value)}
                  placeholder="Enter Razorpay Payment ID"
                  className="course-card w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:border-[var(--course-accent)]"
                />
                <button
                  type="button"
                  onClick={handleExtendValidity}
                  disabled={extending}
                  className="course-accent-bg inline-flex shrink-0 items-center justify-center rounded-xl px-5 py-3 text-sm font-bold transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {extending ? 'Extending...' : 'Confirm extension'}
                </button>
              </div>
              {extensionMessage && <p className="course-muted mt-3 text-sm">{extensionMessage}</p>}
            </section>

            {activeSection === 'overview' && (
              <section className="mt-8">
                <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                  <div>
                    <p className="course-accent text-xs font-bold uppercase tracking-[0.16em]">Course curriculum</p>
                    <h2 className="course-text mt-2 text-2xl font-bold">Continue your learning path</h2>
                  </div>
                  <p className="course-muted text-sm">Complete lessons to unlock your next milestone.</p>
                </div>

                <div className="space-y-4">
                  {course.syllabus?.map((module, index) => {
                    const isExpanded = openModule === index;
                    const moduleLessonIds = (module.lectures || []).map((_, i) => `${index}-${i}`);
                    const moduleCompleted = moduleLessonIds.filter((id) => completedLessons.includes(id)).length;
                    const moduleProgress = moduleLessonIds.length
                      ? Math.round((moduleCompleted / moduleLessonIds.length) * 100)
                      : 0;

                    return (
                      <article key={module.title} className="course-card overflow-hidden rounded-xl border shadow-sm">
                        <button
                          onClick={() => setOpenModule(isExpanded ? null : index)}
                          className="w-full p-5 text-left sm:p-6"
                          aria-expanded={isExpanded}
                        >
                          <div className="flex items-start justify-between gap-5">
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-3">
                                <span className="course-soft course-muted grid h-9 w-9 shrink-0 place-items-center rounded-xl text-sm font-bold">
                                  {String(index + 1).padStart(2, '0')}
                                </span>
                                <div>
                                  <h3 className="course-text font-bold">{module.title}</h3>
                                  <p className="course-muted mt-1 text-xs">{moduleCompleted} of {moduleLessonIds.length} lessons completed</p>
                                </div>
                              </div>
                              <div className="course-soft mt-5 h-1.5 overflow-hidden rounded-full">
                                <div className="course-accent-bg h-full rounded-full transition-all" style={{ width: `${moduleProgress}%` }} />
                              </div>
                            </div>
                            <div className="flex shrink-0 items-center gap-3">
                              <span className="course-accent hidden text-sm font-bold sm:inline">{moduleProgress}%</span>
                              <ChevronDown size={20} className={`course-muted transition ${isExpanded ? 'rotate-180' : ''}`} />
                            </div>
                          </div>
                        </button>

                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="course-border border-t"
                            >
                              {(module.lectures || []).map((lecture, i) => {
                                const lessonId = `${index}-${i}`;
                                const isCompleted = completedLessons.includes(lessonId);
                                const isCurrent = currentLesson?.lessonId === lessonId;
                                const isLocked = !isCompleted && !isCurrent;
                                const status = isCompleted ? 'Completed' : isCurrent ? 'In progress' : 'Locked';

                                return (
                                  <div
                                    id={`lesson-${lessonId}`}
                                    key={lessonId}
                                    className={`course-border flex flex-col gap-4 border-b px-5 py-4 last:border-b-0 sm:flex-row sm:items-center sm:justify-between sm:px-6 ${
                                      isCurrent ? 'course-accent-soft' : ''
                                    }`}
                                  >
                                    <button
                                      onClick={() => !isLocked && handleLectureClick(lecture)}
                                      disabled={isLocked}
                                      className="flex min-w-0 items-center gap-4 text-left disabled:cursor-not-allowed"
                                    >
                                      <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${
                                        isCompleted ? 'course-accent-soft' : isCurrent ? 'course-accent-bg' : 'course-soft course-muted'
                                      }`}>
                                        {isCompleted ? <CheckCircle2 size={18} /> : isLocked ? <Lock size={16} /> : <Play size={16} fill="currentColor" />}
                                      </span>
                                      <span className="min-w-0">
                                        <span className={`block truncate text-sm font-semibold ${isLocked ? 'course-muted' : 'course-text'}`}>{lecture.title}</span>
                                        <span className="course-muted mt-1 flex items-center gap-1.5 text-xs"><Clock size={12} /> {lecture.duration || 'Video lesson'}</span>
                                      </span>
                                    </button>

                                    <div className="flex items-center justify-between gap-4 pl-14 sm:justify-end sm:pl-0">
                                      <span className={`rounded-full px-3 py-1 text-xs font-bold ${
                                        isCompleted || isCurrent ? 'course-accent-soft' : 'course-soft course-muted'
                                      }`}>{status}</span>
                                      {!isLocked && (
                                        <button
                                          onClick={(event) => toggleLessonCompletion(event, lessonId)}
                                          className="course-muted text-xs font-bold transition hover:opacity-70"
                                        >
                                          {isCompleted ? 'Mark incomplete' : 'Mark complete'}
                                        </button>
                                      )}
                                    </div>
                                  </div>
                                );
                              })}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </article>
                    );
                  })}
                </div>
              </section>
            )}

            {activeSection === 'materials' && (
              <section className="course-card mt-8 rounded-xl border p-6 shadow-sm sm:p-8">
                <FileText className="course-accent" size={28} />
                <h2 className="course-text mt-5 text-2xl font-bold">Course materials</h2>
                <p className="course-muted mt-2 max-w-2xl text-sm leading-6">Downloadable notes, source code, assignments, and reference guides will appear here as they are added to the course.</p>
                <div className="course-soft course-muted course-border mt-7 rounded-xl border border-dashed p-8 text-center text-sm">No downloadable materials have been published yet.</div>
              </section>
            )}

            {activeSection === 'community' && (
              <section className="course-card mt-8 rounded-xl border p-6 shadow-sm sm:p-8">
                <MessageCircle className="course-accent" size={28} />
                <h2 className="course-text mt-5 text-2xl font-bold">Community forums</h2>
                <p className="course-muted mt-2 max-w-2xl text-sm leading-6">Discuss lessons, share progress, and get support from fellow learners and instructors.</p>
                <a href="https://t.me/Code_Riz" target="_blank" rel="noreferrer" className="course-accent-bg mt-7 inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition hover:opacity-90">
                  <Users size={17} /> Open learner community
                </a>
              </section>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default CourseDetail;
