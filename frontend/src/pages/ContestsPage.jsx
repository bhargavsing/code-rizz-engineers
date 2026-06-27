import { useState, useEffect } from 'react';
import api from '../api/axiosInstance.js';
import ContestCard from '../components/contest/ContestCard.jsx';

const ContestsPage = () => {
  const [contests, setContests] = useState([]);
  const [upcoming, setUpcoming] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [timeLeft, setTimeLeft] = useState('');
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return true;
    return (document.documentElement.getAttribute('data-theme') || 'dark') === 'dark';
  });

  // Keep this page in sync with the theme button in the global navbar.
  useEffect(() => {
    const root = document.documentElement;
    const syncTheme = () => setIsDark(root.getAttribute('data-theme') === 'dark');
    const observer = new MutationObserver(syncTheme);

    root.classList.add('contests-active');
    observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] });

    return () => {
      observer.disconnect();
      root.classList.remove('contests-active');
    };
  }, []);

  useEffect(() => {
    const fetchContests = async () => {
      try {
        const [allRes, upcomingRes] = await Promise.all([
          api.get('/contests'),
          api.get('/contests/upcoming').catch(() => ({ data: { data: null } })),
        ]);
        setContests(allRes.data.data);
        setUpcoming(upcomingRes.data.data);
      } catch {
        setError('Failed to load contests');
      } finally {
        setLoading(false);
      }
    };

    fetchContests();
  }, []);

  useEffect(() => {
    if (!upcoming?.startTime) return;

    const calculateTimeLeft = () => {
      const diff = new Date(upcoming.startTime) - new Date();

      if (diff <= 0) {
        setTimeLeft('Contest is Live!');
        return false;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const secs = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft(`${days}d ${hours}h ${mins}m ${secs}s`);
      return true;
    };

    if (!calculateTimeLeft()) return;

    const interval = setInterval(() => {
      if (!calculateTimeLeft()) clearInterval(interval);
    }, 1000);

    return () => clearInterval(interval);
  }, [upcoming]);

  // This is the same palette used by the Courses page.
  const contestTheme = {
    '--contest-page': isDark ? '#050c08' : '#fff1f2',
    '--contest-card': isDark ? 'rgba(10, 18, 14, 0.72)' : '#ffffff',
    '--contest-border': isDark ? 'rgba(255, 255, 255, 0.08)' : '#ffe4e6',
    '--contest-text': isDark ? '#ffffff' : '#0f172a',
    '--contest-muted': isDark ? 'rgba(255, 255, 255, 0.65)' : '#475569',
    '--contest-accent': isDark ? '#10b981' : '#db2777',
  };

  return (
    <div
      className="relative min-h-screen overflow-hidden px-6 pb-32 pt-32 font-sans transition-colors duration-300 sm:px-8 lg:px-12"
      style={{ ...contestTheme, backgroundColor: 'var(--contest-page)', color: 'var(--contest-text)' }}
    >
      <style>{`
        html.contests-active[data-theme='dark']::before { display: none; }
      `}</style>

      <div
        className="pointer-events-none absolute inset-0 z-0 transition-all duration-300"
        style={{
          background: isDark
            ? 'radial-gradient(circle at top left, rgba(16, 185, 129, 0.08), transparent 50%)'
            : 'radial-gradient(circle at top left, rgba(244, 63, 94, 0.12), transparent 50%)',
        }}
      />

      <main className="relative z-10 mx-auto max-w-6xl">
        {loading ? (
          <div className="flex min-h-[60vh] items-center justify-center">
            <p className="animate-pulse text-xl">Loading contests...</p>
          </div>
        ) : error ? (
          <div className="flex min-h-[60vh] items-center justify-center">
            <p className="text-xl text-red-500">{error}</p>
          </div>
        ) : (
          <>
            {upcoming && (
              <div
                className="mb-10 rounded-[32px] border p-8 text-center shadow-md backdrop-blur-sm"
                style={{ backgroundColor: 'var(--contest-card)', borderColor: 'var(--contest-border)' }}
              >
                <p
                  className="mb-2 text-sm font-semibold uppercase tracking-widest"
                  style={{ color: 'var(--contest-accent)' }}
                >
                  Next Weekly Contest
                </p>
                <h2 className="mb-2 text-3xl font-bold">{upcoming.title}</h2>
                <p className="mx-auto mb-6 max-w-2xl" style={{ color: 'var(--contest-muted)' }}>
                  {upcoming.description}
                </p>
                <div
                  className="mb-2 min-h-[40px] font-mono text-4xl font-bold"
                  style={{ color: 'var(--contest-accent)' }}
                >
                  {timeLeft || 'Calculating...'}
                </div>
                <p className="text-sm" style={{ color: 'var(--contest-muted)' }}>Until contest starts</p>
              </div>
            )}

            <h2 className="mb-6 text-2xl font-bold">All Contests</h2>

            {contests.length === 0 ? (
              <p
                className="rounded-2xl border py-20 text-center backdrop-blur-sm"
                style={{
                  color: 'var(--contest-muted)',
                  backgroundColor: 'var(--contest-card)',
                  borderColor: 'var(--contest-border)',
                }}
              >
                No contests yet. Check back soon!
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {contests.map((contest) => (
                  <ContestCard key={contest._id} contest={contest} />
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default ContestsPage;
