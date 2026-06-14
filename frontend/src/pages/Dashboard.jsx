import { motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Flame,
  GraduationCap,
  LoaderCircle,
  Phone,
  Trophy,
} from 'lucide-react';
import coursesData from '../data/courses';
import leetcodeData from '../data/leetcode';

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

function Dashboard() {
  const navigate = useNavigate();
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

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

  useEffect(() => {
    const existingScript = document.getElementById('razorpay-embed-btn-js');
    if (existingScript) return undefined;

    const script = document.createElement('script');
    script.defer = true;
    script.id = 'razorpay-embed-btn-js';
    script.src = 'https://cdn.razorpay.com/static/embed_btn/bundle.js';
    document.body.appendChild(script);

    return () => script.remove();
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

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#050c08] text-emerald-400">
        <LoaderCircle className="animate-spin" size={32} />
      </div>
    );
  }

  if (error || !dashboard) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#050c08] px-6 text-white">
        <div className="max-w-md rounded-3xl border border-white/10 bg-white/5 p-8 text-center">
          <h1 className="text-2xl font-bold">Dashboard unavailable</h1>
          <p className="mt-3 text-sm text-white/60">{error || 'Please try again shortly.'}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-6 rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-bold text-slate-950"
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
      className="min-h-screen px-5 pb-20 pt-28 sm:px-8"
      style={{ backgroundColor: 'var(--bg-color)', color: 'var(--text-main)' }}
    >
      <main className="mx-auto max-w-7xl">
        <button
          onClick={() => navigate('/')}
          className="mb-8 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold"
          style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--surface-color)' }}
        >
          <ArrowLeft size={16} /> Home
        </button>

        <motion.header
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col justify-between gap-6 rounded-[28px] border p-6 sm:flex-row sm:items-center sm:p-8"
          style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--surface-color)' }}
        >
          <div className="flex items-center gap-4">
            {user.avatar ? (
              <img src={user.avatar} alt="" className="h-16 w-16 rounded-2xl object-cover" />
            ) : (
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500 text-2xl font-black text-slate-950">
                {user.name?.charAt(0)?.toUpperCase()}
              </div>
            )}
            <div>
              <p className="text-sm font-semibold text-emerald-500">Learner dashboard</p>
              <h1 className="mt-1 text-2xl font-black sm:text-3xl">Welcome back, {user.name}</h1>
              <p className="mt-1 text-sm opacity-60">{user.email}</p>
            </div>
          </div>
          <div className="rounded-2xl bg-emerald-500 px-5 py-4 text-slate-950">
            <p className="text-xs font-black uppercase tracking-wider">Level {dsa.level}</p>
            <p className="mt-1 text-lg font-black">{LEVEL_NAMES[dsa.level - 1]}</p>
          </div>
        </motion.header>

        <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'DSA completed', value: `${dsa.completedQuestions}/${dsa.totalQuestions}`, icon: CheckCircle2 },
            { label: 'Global rank', value: `#${dsa.rank} of ${dsa.rankedLearners}`, icon: Trophy },
            { label: 'Current streak', value: `${dsa.streak} day${dsa.streak === 1 ? '' : 's'}`, icon: Flame },
            { label: 'Enrolled courses', value: enrolledCourses.length, icon: GraduationCap },
          ].map(({ label, value, icon: Icon }) => (
            <div
              key={label}
              className="rounded-3xl border p-5"
              style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--surface-color)' }}
            >
              <Icon size={20} className="text-emerald-500" />
              <p className="mt-5 text-2xl font-black">{value}</p>
              <p className="mt-1 text-sm opacity-60">{label}</p>
            </div>
          ))}
        </section>

        <section className="mt-6 grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <div
            className="rounded-[28px] border p-6 sm:p-8"
            style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--surface-color)' }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-emerald-500">DSA growth</p>
                <h2 className="mt-2 text-2xl font-black">Level {dsa.level} progress</h2>
              </div>
              <span className="rounded-full border px-3 py-1 text-sm font-bold" style={{ borderColor: 'var(--border-color)' }}>
                {overallDsaProgress}% overall
              </span>
            </div>
            <div className="mt-7 h-3 overflow-hidden rounded-full bg-black/10">
              <div className="h-full rounded-full bg-emerald-500" style={{ width: `${dsa.levelProgress}%` }} />
            </div>
            <div className="mt-3 flex justify-between text-sm opacity-60">
              <span>{LEVEL_NAMES[dsa.level - 1]}</span>
              <span>
                {dsa.level === dsa.maxLevel
                  ? 'Highest level reached'
                  : `${dsa.nextLevelTarget - dsa.completedQuestions} questions to next level`}
              </span>
            </div>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border p-4" style={{ borderColor: 'var(--border-color)' }}>
                <p className="text-xs font-bold uppercase tracking-wider opacity-50">Strongest pattern</p>
                <p className="mt-2 font-bold">{strongestPattern}</p>
              </div>
              <button
                onClick={() => navigate('/practice')}
                className="flex items-center justify-between rounded-2xl bg-emerald-500 p-4 text-left font-bold text-slate-950"
              >
                Continue DSA practice <ArrowRight size={18} />
              </button>
            </div>
          </div>

          <div
            className="rounded-[28px] border p-6 sm:p-8"
            style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--surface-color)' }}
          >
            <CalendarDays className="text-emerald-500" />
            <h2 className="mt-5 text-2xl font-black">Book a call</h2>
            <p className="mt-3 text-sm leading-6 opacity-60">
              Schedule a focused 30-minute mentoring session for course, career, or interview guidance.
            </p>
            <p className="mt-5 text-xl font-black">₹999 / 30 minutes</p>
            <div className="mt-5">
              <div
                className="razorpay-embed-btn"
                data-url="https://pages.razorpay.com/plink_Sna7fAKs175FKu"
                data-text="Book a Call - ₹999"
                data-color="#10B981"
                data-size="large"
              />
            </div>
            <Phone size={18} className="mt-5 opacity-40" />
          </div>
        </section>

        <section className="mt-10">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-emerald-500">Your learning</p>
              <h2 className="mt-2 text-2xl font-black">Enrolled courses</h2>
            </div>
            <button onClick={() => navigate('/courses')} className="text-sm font-bold text-emerald-500">
              Browse courses
            </button>
          </div>

          {enrolledCourses.length ? (
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {enrolledCourses.map((course) => (
                <button
                  key={course.id}
                  onClick={() => navigate(`/courses/${course.id}`)}
                  className="rounded-[26px] border p-6 text-left transition hover:-translate-y-1"
                  style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--surface-color)' }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <BookOpen className="text-emerald-500" />
                    <span className="text-sm font-black text-emerald-500">{course.percentage}%</span>
                  </div>
                  <h3 className="mt-5 text-xl font-black">{course.name}</h3>
                  <p className="mt-2 text-sm opacity-60">
                    {course.completedLessons} of {course.totalLessons} lessons completed
                  </p>
                  <div className="mt-5 h-2 overflow-hidden rounded-full bg-black/10">
                    <div className="h-full rounded-full bg-emerald-500" style={{ width: `${course.percentage}%` }} />
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div
              className="mt-5 rounded-[26px] border p-7"
              style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--surface-color)' }}
            >
              <p className="font-bold">You have not enrolled in a paid course yet.</p>
              <button onClick={() => navigate('/courses')} className="mt-4 text-sm font-bold text-emerald-500">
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
                  className="rounded-3xl border p-5 text-left"
                  style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--surface-color)' }}
                >
                  <p className="text-sm font-bold text-emerald-500">{course.price}</p>
                  <p className="mt-3 font-black">{course.name}</p>
                  <p className="mt-2 text-xs opacity-55">{course.duration}</p>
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
