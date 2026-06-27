import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import api from '../api/axiosInstance.js';

const ProfilePage = () => {
  const { user } = useAuth();

  const [handle, setHandle] = useState(user?.codeforcesHandle || '');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return true;
    return (document.documentElement.getAttribute('data-theme') || 'dark') === 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    const syncTheme = () => setIsDark(root.getAttribute('data-theme') === 'dark');
    const observer = new MutationObserver(syncTheme);

    root.classList.add('themed-page-active');
    syncTheme();
    observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] });

    return () => {
      observer.disconnect();
      root.classList.remove('themed-page-active');
    };
  }, []);

  const profileTheme = {
    '--contest-page': isDark ? '#050c08' : '#fff1f2',
    '--contest-card': isDark ? 'rgba(10, 18, 14, 0.72)' : '#ffffff',
    '--contest-card-strong': isDark ? '#0a120e' : '#fff7f8',
    '--contest-border': isDark ? 'rgba(255, 255, 255, 0.08)' : '#ffe4e6',
    '--contest-text': isDark ? '#ffffff' : '#0f172a',
    '--contest-muted': isDark ? 'rgba(255, 255, 255, 0.65)' : '#475569',
    '--contest-subtle': isDark ? 'rgba(255, 255, 255, 0.42)' : '#64748b',
    '--contest-accent': isDark ? '#10b981' : '#db2777',
    '--contest-accent-soft': isDark ? 'rgba(16, 185, 129, 0.1)' : '#fce7f3',
  };

  const handleSaveHandle = async () => {
    if (!handle.trim()) {
      setIsError(true);
      setMessage('Please enter your Codeforces handle');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const res = await api.put('/profile/codeforces-handle', {
        handle: handle.trim(),
      });

      setIsError(false);
      setMessage(res.data.message);
    } catch (err) {
      setIsError(true);
      setMessage(err.response?.data?.message || 'Failed to update handle');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="app-theme-page relative min-h-screen overflow-hidden px-6 pb-24 pt-32 transition-colors duration-300"
      style={{
        ...profileTheme,
        backgroundColor: 'var(--contest-page)',
        color: 'var(--contest-text)',
      }}
    >
      <main className="relative z-10 mx-auto max-w-3xl">
        <h1 className="mb-8 text-3xl font-bold">Profile Settings</h1>

        <section className="contest-surface mb-6 rounded-2xl border p-6 shadow-md backdrop-blur-sm">
          <div className="flex items-center gap-4">
            {user?.avatar ? (
              <img
                src={user.avatar}
                alt={user.name}
                className="h-16 w-16 rounded-full object-cover"
              />
            ) : (
              <div className="contest-accent-bg flex h-16 w-16 items-center justify-center rounded-full text-2xl font-bold text-white">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
            )}
            <div>
              <h2 className="text-xl font-bold">{user?.name}</h2>
              <p className="contest-muted text-sm">{user?.email}</p>
              <span className={`mt-1 inline-block rounded-full px-2 py-1 text-xs ${
                user?.role === 'admin'
                  ? 'bg-red-500/10 text-red-500'
                  : 'contest-accent-soft'
              }`}>
                {user?.role?.toUpperCase()}
              </span>
            </div>
          </div>
        </section>

        <section className="contest-surface mb-6 rounded-2xl border p-6 shadow-md backdrop-blur-sm">
          <div className="mb-2 flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-500/10">
              <span className="text-sm font-bold text-red-500">CF</span>
            </div>
            <h3 className="text-lg font-bold">Codeforces Handle</h3>
          </div>
          <p className="contest-muted mb-6 text-sm">
            Link your Codeforces handle to participate in contests and verify your submissions automatically.
          </p>

          {user?.codeforcesHandle && (
            <div className="mb-4 flex items-center gap-2 rounded-xl border border-green-500/30 bg-green-500/10 px-4 py-3">
              <span className="text-sm font-semibold text-green-500">
                ✅ Currently linked: <span className="font-bold">{user.codeforcesHandle}</span>
              </span>
            </div>
          )}

          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              value={handle}
              onChange={(event) => setHandle(event.target.value)}
              placeholder="e.g. tourist"
              className="contest-surface-strong min-w-0 flex-1 rounded-xl border px-4 py-3 outline-none transition placeholder:opacity-50 focus:ring-2"
              style={{
                color: 'var(--contest-text)',
                '--tw-ring-color': 'var(--contest-accent)',
              }}
            />
            <button
              onClick={handleSaveHandle}
              disabled={loading}
              className="contest-accent-bg rounded-xl px-6 py-3 font-bold text-white transition hover:opacity-90 disabled:opacity-50"
            >
              {loading ? 'Verifying...' : 'Save'}
            </button>
          </div>

          {message && (
            <div className={`mt-4 rounded-xl border px-4 py-3 text-sm font-semibold ${
              isError
                ? 'border-red-500/30 bg-red-500/10 text-red-500'
                : 'border-green-500/30 bg-green-500/10 text-green-500'
            }`}>
              {message}
            </div>
          )}

          <p className="contest-subtle mt-3 text-xs">
            Your handle is verified against the Codeforces API before saving.
            Make sure it matches exactly as shown on your Codeforces profile.
          </p>
        </section>

        <section className="contest-surface rounded-2xl border p-6 shadow-md backdrop-blur-sm">
          <h3 className="mb-4 text-lg font-bold">Contest Stats</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              ['0', 'Contests Joined'],
              ['0', 'Problems Solved'],
              ['0', 'Best Rank'],
            ].map(([value, label]) => (
              <div key={label} className="contest-surface-strong rounded-xl border p-4 text-center">
                <p className="contest-accent text-2xl font-bold">{value}</p>
                <p className="contest-muted mt-1 text-xs">{label}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default ProfilePage;
