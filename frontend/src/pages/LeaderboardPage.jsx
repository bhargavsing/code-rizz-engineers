import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axiosInstance.js';
import { useAuth } from '../context/AuthContext.jsx';

const LeaderboardPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [contest, setContest] = useState(null);
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('contest-experience-active');
    return () => root.classList.remove('contest-experience-active');
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [contestRes, leaderboardRes] = await Promise.all([
          api.get(`/contests/${id}`),
          api.get(`/contests/${id}/leaderboard`),
        ]);

        setContest(contestRes.data.data);
        setLeaderboard(leaderboardRes.data.data);
      } catch (err) {
        setError('Failed to load leaderboard');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);const getMedalColor = (index) => {
    switch (index) {
      case 0: return 'text-yellow-400'; // 🥇 Gold
      case 1: return 'text-gray-300';   // 🥈 Silver
      case 2: return 'text-amber-600';  // 🥉 Bronze
      default: return 'text-gray-500';
    }
  };

  const getMedalEmoji = (index) => {
    switch (index) {
      case 0: return '🥇';
      case 1: return '🥈';
      case 2: return '🥉';
      default: return `#${index + 1}`;
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  const isCurrentUser = (entry) => {
    return user && entry.user._id === user._id;
  };if (loading) return (
    <div className="contest-theme-page relative flex min-h-screen items-center justify-center overflow-hidden">
      <p className="relative z-10 animate-pulse text-xl">Loading leaderboard...</p>
    </div>
  );

  if (error) return (
    <div className="contest-theme-page relative flex min-h-screen items-center justify-center overflow-hidden">
      <p className="relative z-10 text-xl text-red-500">{error}</p>
    </div>
  );const top3 = leaderboard.slice(0, 3);
  const rest = leaderboard.slice(3);

  return (
    <div className="contest-theme-page relative min-h-screen overflow-hidden px-6 pb-24 pt-32">
      <main className="relative z-10 mx-auto max-w-4xl">

      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">🏆 Leaderboard</h1>
          {contest && (
            <p className="contest-muted mt-1">{contest.title}</p>
          )}
        </div>
        <button
          onClick={() => navigate(`/contests`)}
          className="contest-muted text-sm transition hover:opacity-70"
        >
          ← Back to Contests
        </button>
      </div>

      {/* Prizes Banner */}
      {contest?.prizes && (
        <div className="grid grid-cols-3 gap-4 mb-10">
          <div className="contest-surface rounded-xl border border-yellow-500/30 p-4 text-center shadow-sm">
            <p className="text-yellow-400 text-2xl mb-1">🥇</p>
            <p className="contest-muted mb-1 text-xs">1st Place</p>
            <p className="font-semibold">{contest.prizes.first || 'TBD'}</p>
          </div>
          <div className="contest-surface rounded-xl border border-gray-400/30 p-4 text-center shadow-sm">
            <p className="text-gray-300 text-2xl mb-1">🥈</p>
            <p className="contest-muted mb-1 text-xs">2nd Place</p>
            <p className="font-semibold">{contest.prizes.second || 'TBD'}</p>
          </div>
          <div className="contest-surface rounded-xl border border-amber-600/30 p-4 text-center shadow-sm">
            <p className="text-amber-600 text-2xl mb-1">🥉</p>
            <p className="contest-muted mb-1 text-xs">3rd Place</p>
            <p className="font-semibold">{contest.prizes.third || 'TBD'}</p>
          </div>
        </div>
      )}

      {/* Empty State */}
      {leaderboard.length === 0 && (
        <div className="text-center py-20">
          <p className="contest-muted text-xl">No submissions yet</p>
          <p className="contest-subtle mt-2 text-sm">Be the first to solve a question!</p>
        </div>
      )}{/* Leaderboard Table */}
      {leaderboard.length > 0 && (
        <div className="contest-surface overflow-hidden rounded-2xl border shadow-md">

          {/* Table Header */}
          <div className="contest-surface-strong contest-muted grid grid-cols-12 gap-4 px-6 py-3 text-sm font-semibold">
            <div className="col-span-1">Rank</div>
            <div className="col-span-5">User</div>
            <div className="col-span-2 text-center">Solved</div>
            <div className="col-span-2 text-center">Score</div>
            <div className="col-span-2 text-center">Time</div>
          </div>

          {/* Table Rows */}
          {leaderboard.map((entry, index) => (
            <div
              key={entry.user._id}
              className={`grid grid-cols-12 items-center gap-4 border-t px-6 py-4 transition ${
                isCurrentUser(entry)
                  ? 'contest-accent-soft border-l-2'
                  : 'hover:opacity-75'
              }`}
              style={{
                borderTopColor: 'var(--contest-border)',
                borderLeftColor: isCurrentUser(entry) ? 'var(--contest-accent)' : undefined,
              }}
            >
              {/* Rank */}
              <div className={`col-span-1 font-bold text-lg ${getMedalColor(index)}`}>
                {getMedalEmoji(index)}
              </div>

              {/* User */}
              <div className="col-span-5 flex items-center gap-3">
                {entry.user.avatar ? (
                  <img
                    src={entry.user.avatar}
                    alt={entry.user.name}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                ) : (
                  <div className="contest-accent-bg flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold text-white">
                    {entry.user.name?.charAt(0).toUpperCase()}
                  </div>
                )}
                <div>
                  <p className="font-semibold">
                    {entry.user.name}
                    {isCurrentUser(entry) && (
                      <span className="contest-accent ml-2 text-xs">(You)</span>
                    )}
                  </p>
                </div>
              </div>

              {/* Solved */}
              <div className="contest-muted col-span-2 text-center">
                {entry.solved}/4
              </div>

              {/* Score */}
              <div className="contest-accent col-span-2 text-center font-bold">
                {entry.totalScore}
              </div>

              {/* Time */}
              <div className="contest-muted col-span-2 text-center text-sm">
                {formatTime(entry.totalTime)}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Virtual Contest CTA */}
      {contest?.isVirtualAvailable && (
        <div className="contest-surface mt-8 rounded-xl border p-6 text-center shadow-sm">
          <p className="contest-accent mb-2 font-semibold">Missed the contest?</p>
          <p className="contest-muted mb-4 text-sm">Try it in virtual mode with the same 90 min timer!</p>
          <button
            onClick={() => navigate(`/contests/${id}`)}
            className="contest-accent-bg rounded-xl px-8 py-3 font-bold text-white transition hover:opacity-90"
          >
            Start Virtual Contest →
          </button>
        </div>
      )}

      </main>
    </div>
  );
};

export default LeaderboardPage;
