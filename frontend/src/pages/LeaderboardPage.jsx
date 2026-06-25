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
  const [error, setError] = useState(null);useEffect(() => {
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
    <div className="min-h-screen bg-gray-950 flex items-center justify-center">
      <p className="text-white text-xl">Loading leaderboard...</p>
    </div>
  );

  if (error) return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center">
      <p className="text-red-400 text-xl">{error}</p>
    </div>
  );const top3 = leaderboard.slice(0, 3);
  const rest = leaderboard.slice(3);

  return (
    <div className="min-h-screen bg-gray-950 text-white px-6 py-10 pt-24 max-w-4xl mx-auto">

      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">🏆 Leaderboard</h1>
          {contest && (
            <p className="text-gray-400 mt-1">{contest.title}</p>
          )}
        </div>
        <button
          onClick={() => navigate(`/contests`)}
          className="text-gray-400 hover:text-white text-sm transition"
        >
          ← Back to Contests
        </button>
      </div>

      {/* Prizes Banner */}
      {contest?.prizes && (
        <div className="grid grid-cols-3 gap-4 mb-10">
          <div className="bg-gray-800 rounded-xl p-4 text-center border border-yellow-500/30">
            <p className="text-yellow-400 text-2xl mb-1">🥇</p>
            <p className="text-xs text-gray-400 mb-1">1st Place</p>
            <p className="text-white font-semibold">{contest.prizes.first || 'TBD'}</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-4 text-center border border-gray-400/30">
            <p className="text-gray-300 text-2xl mb-1">🥈</p>
            <p className="text-xs text-gray-400 mb-1">2nd Place</p>
            <p className="text-white font-semibold">{contest.prizes.second || 'TBD'}</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-4 text-center border border-amber-600/30">
            <p className="text-amber-600 text-2xl mb-1">🥉</p>
            <p className="text-xs text-gray-400 mb-1">3rd Place</p>
            <p className="text-white font-semibold">{contest.prizes.third || 'TBD'}</p>
          </div>
        </div>
      )}

      {/* Empty State */}
      {leaderboard.length === 0 && (
        <div className="text-center py-20">
          <p className="text-gray-400 text-xl">No submissions yet</p>
          <p className="text-gray-600 text-sm mt-2">Be the first to solve a question!</p>
        </div>
      )}{/* Leaderboard Table */}
      {leaderboard.length > 0 && (
        <div className="bg-gray-900 rounded-2xl overflow-hidden border border-gray-700">

          {/* Table Header */}
          <div className="grid grid-cols-12 gap-4 px-6 py-3 bg-gray-800 text-gray-400 text-sm font-semibold">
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
              className={`grid grid-cols-12 gap-4 px-6 py-4 border-t border-gray-800 items-center transition ${
                isCurrentUser(entry)
                  ? 'bg-blue-900/20 border-l-2 border-l-blue-500'
                  : 'hover:bg-gray-800/50'
              }`}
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
                  <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-sm font-bold">
                    {entry.user.name?.charAt(0).toUpperCase()}
                  </div>
                )}
                <div>
                  <p className="font-semibold text-white">
                    {entry.user.name}
                    {isCurrentUser(entry) && (
                      <span className="ml-2 text-xs text-blue-400">(You)</span>
                    )}
                  </p>
                </div>
              </div>

              {/* Solved */}
              <div className="col-span-2 text-center text-gray-300">
                {entry.solved}/4
              </div>

              {/* Score */}
              <div className="col-span-2 text-center font-bold text-green-400">
                {entry.totalScore}
              </div>

              {/* Time */}
              <div className="col-span-2 text-center text-gray-400 text-sm">
                {formatTime(entry.totalTime)}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Virtual Contest CTA */}
      {contest?.isVirtualAvailable && (
        <div className="mt-8 bg-purple-900/20 border border-purple-500/30 rounded-xl p-6 text-center">
          <p className="text-purple-300 font-semibold mb-2">Missed the contest?</p>
          <p className="text-gray-400 text-sm mb-4">Try it in virtual mode with the same 90 min timer!</p>
          <button
            onClick={() => navigate(`/contests/${id}`)}
            className="bg-purple-600 hover:bg-purple-700 px-8 py-3 rounded-xl font-bold transition"
          >
            Start Virtual Contest →
          </button>
        </div>
      )}

    </div>
  );
};

export default LeaderboardPage;