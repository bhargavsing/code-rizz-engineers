import { useState, useEffect } from 'react';
import api from '../api/axiosInstance.js';
import ContestCard from '../components/contest/ContestCard.jsx';

const ContestsPage = () => {
  const [contests, setContests] = useState([]);
  const [upcoming, setUpcoming] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [timeLeft, setTimeLeft] = useState('');

  // 1. Fetch data on mount
  useEffect(() => {
    const fetchContests = async () => {
      try {
        const [allRes, upcomingRes] = await Promise.all([
          api.get('/contests'),
          api.get('/contests/upcoming').catch(() => ({ data: { data: null } })),
        ]);
        setContests(allRes.data.data);
        setUpcoming(upcomingRes.data.data);
      } catch (err) {
        setError('Failed to load contests');
      } finally {
        setLoading(false);
      }
    };

    fetchContests();
  }, []);

  // 2. Optimized Countdown Effect
  useEffect(() => {
    if (!upcoming || !upcoming.startTime) return;

    const calculateTimeLeft = () => {
      const diff = new Date(upcoming.startTime) - new Date();

      if (diff <= 0) {
        setTimeLeft('Contest is Live!');
        return false; // Tells the caller to clear the interval
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const secs = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft(`${days}d ${hours}h ${mins}m ${secs}s`);
      return true;
    };

    // Run immediately on mount so there is no 1-second blank flash
    const shouldContinue = calculateTimeLeft();
    if (!shouldContinue) return;

    const interval = setInterval(() => {
      const keepGoing = calculateTimeLeft();
      if (!keepGoing) {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [upcoming]); // Safely re-runs if the upcoming contest object changes

  if (loading) return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center">
      <p className="text-white text-xl animate-pulse">Loading contests...</p>
    </div>
  );

  if (error) return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center">
      <p className="text-red-400 text-xl">{error}</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-950 text-white px-6 py-24 max-w-6xl mx-auto">

      {/* Upcoming Contest Banner */}
      {upcoming && (
        <div className="bg-gradient-to-r from-blue-900 to-purple-900 rounded-2xl p-8 mb-10 text-center border border-blue-500/30 dynamic-banner">
          <p className="text-blue-300 text-sm font-semibold uppercase tracking-widest mb-2">
            Next Weekly Contest
          </p>
          <h2 className="text-3xl font-bold text-white mb-2">{upcoming.title}</h2>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">{upcoming.description}</p>

          {/* Added a min-height or fallback to prevent layout shifting while parsing */}
          <div className="text-4xl font-mono font-bold text-yellow-400 mb-2 min-h-[40px]">
            {timeLeft || 'Calculating...'}
          </div>
          <p className="text-gray-400 text-sm">Until contest starts</p>
        </div>
      )}

      {/* All Contests Grid */}
      <h2 className="text-2xl font-bold text-white mb-6">All Contests</h2>

      {contests.length === 0 ? (
        <p className="text-gray-400 text-center py-20 bg-gray-900/50 rounded-xl border border-gray-800">
          No contests yet. Check back soon!
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {contests.map((contest) => (
            <ContestCard key={contest._id} contest={contest} />
          ))}
        </div>
      )}

    </div>
  );
};

export default ContestsPage;