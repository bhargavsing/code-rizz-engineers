import { motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ExternalLink,
  Flame,
  GraduationCap,
  LoaderCircle,
  Phone,
  Trophy,
} from 'lucide-react';
import coursesData from '../data/courses';
import leetcodeData from '../data/leetcode';
import ActivityHeatmap from '../components/ActivityHeatmap';

const API_BASE =
  window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    ? 'http://localhost:5000/api'
    : 'https://coderizzengineers12.onrender.com/api';

const LEVEL_NAMES = [
  'DSA Starter',
  'Pattern Explorer',
  'Array Adept',
  'Problem Solver',
  'Algorithm Builder',
  'Pattern Specialist',
  'Interview Ready',
  'Advanced Solver',
  'DSA Expert',
  'CodeRizz Master',
];

const getLessonCount = (course) =>
  course.syllabus?.reduce((total, module) => total + (module.lectures?.length || 0), 0) || 0;

const EXTENSION_PAYMENT_URL = 'https://rzp.io/rzp/vbT9GuB';
const BOOK_CALL_PAYMENT_URL = 'https://rzp.io/rzp/XAEdLrY';
const CALL_WHATSAPP_GROUP_URL = 'https://chat.whatsapp.com/C5QlOLNzkA33PyZY809b3D';

function Dashboard() {
  const navigate = useNavigate();
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [callPaymentId, setCallPaymentId] = useState('');
  const [callVerifyLoading, setCallVerifyLoading] = useState(false);
  const [callVerifyMessage, setCallVerifyMessage] = useState('');
  const [isDark, setIsDark] = useState(
    () => document.documentElement.getAttribute('data-theme') !== 'light'
  );

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.getAttribute('data-theme') === 'dark');
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.classList.add('dashboard-active');
    return () => document.documentElement.classList.remove('dashboard-active');
  }, []);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await fetch(`${API_BASE}/dashboard`, { credentials: 'include' });
        const contentType = response.headers.get('content-type') || '';
        if (!contentType.includes('application/json')) {
          throw new Error(
            'The dashboard API is not available yet. Restart or redeploy the backend server.'
          );
        }
        const result = await response.json();
        if (!response.ok || !result.success) {
          throw new Error(result.message || 'Unable to load dashboard');
        }
        setDashboard(result.dashboard);
      } catch (requestError) {
        setError(requestError.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const enrolledCourses = useMemo(() => {
    if (!dashboard) return [];

    return dashboard.enrolledCourseIds
      .map((courseId) => {
        const course = coursesData.find((item) => item.id === courseId);
        if (!course) return null;
        const progress = dashboard.courseProgress.find((item) => item.courseId === courseId);
        const totalLessons = getLessonCount(course);
        const completedLessons = Math.min(progress?.completedLessons?.length || 0, totalLessons);

        return {
          ...course,
          totalLessons,
          completedLessons,
          percentage: totalLessons ? Math.round((completedLessons / totalLessons) * 100) : 0,
        };
      })
      .filter(Boolean);
  }, [dashboard]);

  const strongestPattern = useMemo(() => {
    if (!dashboard?.dsa.records?.length) return 'Start your first pattern';

    const completedIds = new Set(dashboard.dsa.records.map((record) => record.questionId));
    const scores = leetcodeData.map((topic) => ({
      title: topic.title.replace(/^\d+\.\s*/, ''),
      count: topic.questions.filter((question) => completedIds.has(question.id)).length,
    }));
    scores.sort((a, b) => b.count - a.count);
    return scores[0].count ? scores[0].title : 'Start your first pattern';
  }, [dashboard]);

  const verifyCallPayment = async () => {
    const trimmedPaymentId = callPaymentId.trim();
    if (!trimmedPaymentId) {
      setCallVerifyMessage('Please enter your Razorpay payment ID.');
      return;
    }

    try {
      setCallVerifyLoading(true);
      setCallVerifyMessage('');
      const response = await fetch(`${API_BASE}/payment/confirm-call`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paymentId: trimmedPaymentId }),
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Unable to verify call payment');
      }

      setDashboard((currentDashboard) => ({
        ...currentDashboard,
        hasPaidCall: true,
        callBookings: [
          ...(currentDashboard?.callBookings || []),
          { paymentId: trimmedPaymentId, paidAt: new Date().toISOString() },
        ],
      }));
      setCallPaymentId('');
      setCallVerifyMessage('Payment verified. You can join the WhatsApp group now.');
    } catch (requestError) {
      setCallVerifyMessage(requestError.message);
    } finally {
      setCallVerifyLoading(false);
    }
  };

  const theme = isDark
    ? {
        page: '#050c08',
        surface: 'rgba(10, 18, 14, 0.72)',
        border: 'rgba(255, 255, 255, 0.06)',
        text: '#ffffff',
        muted: 'rgba(255, 255, 255, 0.65)',
        accent: '#10b981',
        track: 'rgba(255, 255, 255, 0.08)',
      }
    : {
        page: '#fff1f2',
        surface: '#ffffff',
        border: '#ffe4e6',
        text: '#0f172a',
        muted: '#475569',
        accent: '#db2777',
        track: '#ffe4e6',
      };

  const dashboardTheme = {
    '--dashboard-page': theme.page,
    '--dashboard-surface': theme.surface,
    '--dashboard-border': theme.border,
    '--dashboard-text': theme.text,
    '--dashboard-muted': theme.muted,
    '--dashboard-accent': theme.accent,
    '--dashboard-track': theme.track,
  };

  if (loading) {
    return (
      <div
        className="flex min-h-screen items-center justify-center transition-colors duration-300"
        style={{ backgroundColor: theme.page, color: theme.accent }}
      >
        <LoaderCircle className="animate-spin" size={32} />
      </div>
    );
  }

  if (error || !dashboard) {
    return (
      <div
        className="flex min-h-screen items-center justify-center px-6 transition-colors duration-300"
        style={{ backgroundColor: theme.page, color: theme.text }}
      >
        <div
          className="max-w-md rounded-3xl border p-8 text-center"
          style={{ backgroundColor: theme.surface, borderColor: theme.border }}
        >
          <h1 className="text-2xl font-bold">Dashboard unavailable</h1>
          <p className="mt-3 text-sm" style={{ color: theme.muted }}>
            {error || 'Please try again shortly.'}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="mt-6 rounded-full px-5 py-2.5 text-sm font-bold text-white"
            style={{ backgroundColor: theme.accent }}
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  const { user, dsa } = dashboard;
  const overallDsaProgress = Math.round((dsa.completedQuestions / dsa.totalQuestions) * 100);
  const availableCourses = coursesData.filter(
    (course) => !dashboard.enrolledCourseIds.includes(course.id)
  );

  return (
    <div
      className="dashboard-page min-h-screen px-5 pb-20 pt-28 transition-colors duration-300 sm:px-8"
      style={{
        ...dashboardTheme,
        backgroundColor: 'var(--dashboard-page)',
        color: 'var(--dashboard-text)',
      }}
    >
      <style>{`
        html.dashboard-active[data-theme='dark']::before { display: none; }
        .dashboard-page .dashboard-card {
          background-color: var(--dashboard-surface);
          border-color: var(--dashboard-border);
        }
        .dashboard-page .dashboard-accent { color: var(--dashboard-accent); }
        .dashboard-page .dashboard-accent-bg { background-color: var(--dashboard-accent); }
        .dashboard-page .dashboard-muted { color: var(--dashboard-muted); }
        .dashboard-page .dashboard-track { background-color: var(--dashboard-track); }
      `}</style>
      <main className="mx-auto max-w-7xl">
        <button
          onClick={() => navigate('/')}
          className="dashboard-card mb-8 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition hover:opacity-80"
        >
          <ArrowLeft size={16} className="dashboard-accent" /> Home
        </button>

        <motion.header
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="dashboard-card flex flex-col justify-between gap-6 rounded-[28px] border p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <div className="flex items-center gap-4">
            {user.avatar ? (
              <img src={user.avatar} alt="" className="h-16 w-16 rounded-2xl object-cover" />
            ) : (
              <div className="dashboard-accent-bg flex h-16 w-16 items-center justify-center rounded-2xl text-2xl font-black text-white">
                {user.name?.charAt(0)?.toUpperCase()}
              </div>
            )}
            <div>
              <p className="dashboard-accent text-sm font-semibold">Learner dashboard</p>
              <h1 className="mt-1 text-2xl font-black sm:text-3xl">Welcome back, {user.name}</h1>
              <p className="dashboard-muted mt-1 text-sm">{user.email}</p>
            </div>
          </div>
          <div className="dashboard-accent-bg rounded-2xl px-5 py-4 text-white">
            <p className="text-xs font-black uppercase tracking-wider">Level {dsa.level}</p>
            <p className="mt-1 text-lg font-black">{LEVEL_NAMES[dsa.level - 1]}</p>
          </div>
        </motion.header>

        <ActivityHeatmap isDark={isDark} />

        <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'DSA completed', value: `${dsa.completedQuestions}/${dsa.totalQuestions}`, icon: CheckCircle2 },
            { label: 'Global rank', value: `#${dsa.rank} of ${dsa.rankedLearners}`, icon: Trophy },
            { label: 'Current streak', value: `${dsa.streak} day${dsa.streak === 1 ? '' : 's'}`, icon: Flame },
            { label: 'Enrolled courses', value: enrolledCourses.length, icon: GraduationCap },
          ].map(({ label, value, icon: Icon }) => (
            <div
              key={label}
              className="dashboard-card rounded-3xl border p-5"
            >
              <Icon size={20} className="dashboard-accent" />
              <p className="mt-5 text-2xl font-black">{value}</p>
              <p className="dashboard-muted mt-1 text-sm">{label}</p>
            </div>
          ))}
        </section>

        <section className="mt-6 grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <div
            className="dashboard-card rounded-[28px] border p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="dashboard-accent text-sm font-bold">DSA growth</p>
                <h2 className="mt-2 text-2xl font-black">Level {dsa.level} progress</h2>
              </div>
              <span className="dashboard-card rounded-full border px-3 py-1 text-sm font-bold">
                {overallDsaProgress}% overall
              </span>
            </div>
            <div className="dashboard-track mt-7 h-3 overflow-hidden rounded-full">
              <div className="dashboard-accent-bg h-full rounded-full" style={{ width: `${dsa.levelProgress}%` }} />
            </div>
            <div className="dashboard-muted mt-3 flex justify-between text-sm">
              <span>{LEVEL_NAMES[dsa.level - 1]}</span>
              <span>
                {dsa.level === dsa.maxLevel
                  ? 'Highest level reached'
                  : `${dsa.nextLevelTarget - dsa.completedQuestions} questions to next level`}
              </span>
            </div>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <div className="dashboard-card rounded-2xl border p-4">
                <p className="dashboard-muted text-xs font-bold uppercase tracking-wider">Strongest pattern</p>
                <p className="mt-2 font-bold">{strongestPattern}</p>
              </div>
              <button
                onClick={() => navigate('/practice')}
                className="dashboard-accent-bg flex items-center justify-between rounded-2xl p-4 text-left font-bold text-white"
              >
                Continue DSA practice <ArrowRight size={18} />
              </button>
            </div>
          </div>

          <div
            className="dashboard-card rounded-[28px] border p-6 sm:p-8"
          >
            <CalendarDays className="dashboard-accent" />
            <h2 className="mt-5 text-2xl font-black">Book a call</h2>
            <p className="dashboard-muted mt-3 text-sm leading-6">
              Schedule a focused 30-minute mentoring session for course, career, or interview guidance.
            </p>
            <p className="mt-5 text-xl font-black">₹999 / 30 minutes</p>
            <div className="mt-5">
              <a
                href={BOOK_CALL_PAYMENT_URL}
                target="_blank"
                rel="noreferrer"
                className="dashboard-accent-bg inline-flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold text-white transition hover:opacity-90"
              >
                Book a Call - ₹999 <ExternalLink size={15} />
              </a>
            </div>
            {dashboard.hasPaidCall ? (
              <a
                href={CALL_WHATSAPP_GROUP_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl border px-5 py-3 text-sm font-bold transition hover:opacity-80"
                style={{ borderColor: theme.border, color: theme.accent }}
              >
                Join WhatsApp group <ExternalLink size={15} />
              </a>
            ) : (
              <div className="mt-5 space-y-3">
                <p className="dashboard-muted text-xs font-semibold">
                  Paid already? Enter your Razorpay payment ID to unlock the WhatsApp group.
                </p>
                <input
                  type="text"
                  value={callPaymentId}
                  onChange={(event) => setCallPaymentId(event.target.value)}
                  placeholder="pay_..."
                  className="dashboard-card w-full rounded-2xl border px-4 py-3 text-sm outline-none"
                  style={{ borderColor: theme.border, color: theme.text }}
                />
                <button
                  type="button"
                  onClick={verifyCallPayment}
                  disabled={callVerifyLoading}
                  className="dashboard-accent-bg inline-flex w-full items-center justify-center rounded-2xl px-5 py-3 text-sm font-bold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {callVerifyLoading ? 'Verifying...' : 'Verify payment'}
                </button>
                {callVerifyMessage && (
                  <p className="dashboard-muted text-xs leading-5">{callVerifyMessage}</p>
                )}
              </div>
            )}
            <Phone size={18} className="dashboard-muted mt-5" />
          </div>
        </section>

        <section className="mt-10">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="dashboard-accent text-sm font-bold">Your learning</p>
              <h2 className="mt-2 text-2xl font-black">Enrolled courses</h2>
            </div>
            <button onClick={() => navigate('/courses')} className="dashboard-accent text-sm font-bold">
              Browse courses
            </button>
          </div>

          {enrolledCourses.length ? (
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {enrolledCourses.map((course) => (
                <article
                  key={course.id}
                  className="dashboard-card rounded-[26px] border p-6 text-left transition hover:-translate-y-1"
                >
                  <div className="flex items-start justify-between gap-4">
                    <BookOpen className="dashboard-accent" />
                    <span className="dashboard-accent text-sm font-black">{course.percentage}%</span>
                  </div>
                  <h3 className="mt-5 text-xl font-black">{course.name}</h3>
                  <p className="dashboard-muted mt-2 text-sm">
                    {course.completedLessons} of {course.totalLessons} lessons completed
                  </p>
                  <div className="dashboard-track mt-5 h-2 overflow-hidden rounded-full">
                    <div className="dashboard-accent-bg h-full rounded-full" style={{ width: `${course.percentage}%` }} />
                  </div>
                  <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => navigate(`/courses/${course.id}`)}
                      className="dashboard-accent-bg inline-flex flex-1 items-center justify-center rounded-2xl px-4 py-3 text-sm font-bold text-white transition hover:opacity-90"
                    >
                      Open course
                    </button>
                    <a
                      href={EXTENSION_PAYMENT_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border px-4 py-3 text-sm font-bold transition hover:opacity-80"
                      style={{ borderColor: theme.border, color: theme.accent }}
                    >
                      Extend validity <ExternalLink size={15} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div
              className="dashboard-card mt-5 rounded-[26px] border p-7"
            >
              <p className="font-bold">You have not enrolled in a paid course yet.</p>
              <button onClick={() => navigate('/courses')} className="dashboard-accent mt-4 text-sm font-bold">
                Explore available courses
              </button>
            </div>
          )}
        </section>

        {availableCourses.length > 0 && (
          <section className="mt-10">
            <h2 className="text-2xl font-black">Available to enroll</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {availableCourses.map((course) => (
                <button
                  key={course.id}
                  onClick={() => navigate(`/courses/${course.id}`)}
                  className="dashboard-card rounded-3xl border p-5 text-left transition hover:-translate-y-1"
                >
                  <p className="dashboard-accent text-sm font-bold">{course.price}</p>
                  <p className="mt-3 font-black">{course.name}</p>
                  <p className="dashboard-muted mt-2 text-xs">{course.duration}</p>
                </button>
              ))}
            </div>
          </section>
        )}
      </main>

    </div>
  );
}

export default Dashboard;
