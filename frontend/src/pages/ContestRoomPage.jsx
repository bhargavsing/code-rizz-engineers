import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axiosInstance.js';
import CountdownTimer from '../components/contest/CountdownTimer.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const ContestRoomPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const [contest, setContest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeQuestion, setActiveQuestion] = useState(0);
  const [submissions, setSubmissions] = useState({});
  const [checking, setChecking] = useState(false);
  const [isVirtual, setIsVirtual] = useState(false);
  const [virtualSession, setVirtualSession] = useState(null);
  const [registered, setRegistered] = useState(false);
  const [checkMessage, setCheckMessage] = useState('');
  
  useEffect(() => {
    const fetchContest = async () => {
      try {
        const res = await api.get(`/contests/${id}`);
        const data = res.data.data;
        setContest(data);

        if (isAuthenticated && data.registeredUsers.includes(user._id)) {
          setRegistered(true);
        }

        if (data.status === 'ended' && data.isVirtualAvailable) {
          setIsVirtual(true);
        }

        // ← Fetch existing submissions to restore score on reload
        if (isAuthenticated) {
          const subRes = await api.get(`/contests/${id}/my-submissions`, {
            params: { isVirtual: data.status === 'ended' },
          });

          const existingSubs = subRes.data.data;

          // Map questionId to index
          const solvedMap = {};
          existingSubs.forEach((sub) => {
            const index = data.questions.findIndex(
              (q) => q._id.toString() === sub.questionId.toString()
            );
            if (index !== -1) {
              solvedMap[index] = 'accepted';
            }
          });

          setSubmissions(solvedMap);
        }

      } catch (err) {
        console.error('Failed to fetch contest', err);
      } finally {
        setLoading(false);
      }
    };

    fetchContest();
  }, [id]);

  const handleRegister = async () => {
    try {
      await api.post(`/contests/${id}/register`);
      setRegistered(true);
    } catch (err) {
      alert(err.response?.data?.message || 'Registration failed');
    }
  };

  const handleStartVirtual = async () => {
    try {
      const res = await api.post(`/contests/${id}/virtual/start`);
      setVirtualSession(res.data.data.virtualSession);
      setIsVirtual(true);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to start virtual contest');
    }
  };

  // Opens Codeforces problem in new tab
  const handleSolveOnCodeforces = (question) => {
    window.open(question.codeforcesUrl, '_blank');
  };

  // Check submission on Codeforces
  const handleCheckSubmission = async (questionId, index) => {
    setChecking(true);
    setCheckMessage('');
    try {
      const res = await api.post(`/contests/${id}/submit`, {
        questionId,
        isVirtual,
      });

      if (res.data.success) {
        setSubmissions((prev) => ({ ...prev, [index]: 'accepted' }));
        setCheckMessage('✅ Accepted! Score added to leaderboard.');
      } else {
        setCheckMessage('❌ No accepted submission found on Codeforces yet.');
      }
    } catch (err) {
      setCheckMessage(err.response?.data?.message || 'Verification failed');
    } finally {
      setChecking(false);
    }
  }; if (loading) return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center">
      <p className="text-white text-xl">Loading contest...</p>
    </div>
  );

  if (!contest) return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center">
      <p className="text-red-400 text-xl">Contest not found</p>
    </div>
  );

  // Upcoming
  if (contest.status === 'upcoming') {
    return (
      <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center text-white gap-6">
        <h1 className="text-3xl font-bold">{contest.title}</h1>
        <p className="text-gray-400">{contest.description}</p>
        <p className="text-yellow-400 text-lg">Contest hasn't started yet</p>
        {!registered ? (
          <button
            onClick={handleRegister}
            className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-xl font-bold transition"
          >
            Register for Contest
          </button>
        ) : (
          <p className="text-green-400 font-semibold">✅ You are registered!</p>
        )}
      </div>
    );
  }

  // Ended — virtual start screen
  if (contest.status === 'ended' && !virtualSession) {
    return (
      <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center text-white gap-6">
        <h1 className="text-3xl font-bold">{contest.title}</h1>
        <p className="text-gray-400">This contest has ended</p>
        {contest.isVirtualAvailable && (
          <button
            onClick={handleStartVirtual}
            className="bg-purple-600 hover:bg-purple-700 px-8 py-3 rounded-xl font-bold transition"
          >
            Start Virtual Contest
          </button>
        )}
        <button
          onClick={() => navigate(`/contests/${id}/leaderboard`)}
          className="bg-gray-700 hover:bg-gray-600 px-8 py-3 rounded-xl font-bold transition"
        >
          View Leaderboard
        </button>
      </div>
    );
  } const endTime = isVirtual ? virtualSession?.endTime : contest.endTime;
  const currentQuestion = contest.questions[activeQuestion];

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col pt-16">

      {/* Top Bar */}
      <div className="bg-gray-900 border-b border-gray-700 px-6 py-3 flex justify-between items-center">
        <h1 className="font-bold text-lg">{contest.title}</h1>
        <CountdownTimer
          endTime={endTime}
          onTimeUp={() => alert('⏰ Time is up!')}
        />
        {isVirtual && (
          <span className="text-purple-400 text-sm font-semibold">
            🎮 Virtual Mode
          </span>
        )}
      </div>

      <div className="flex flex-1">

        {/* Left — Question Tabs */}
        <div className="w-64 border-r border-gray-700 bg-gray-900 flex flex-col">
          <p className="text-gray-400 text-xs font-semibold px-4 py-3 border-b border-gray-700 uppercase tracking-widest">
            Questions
          </p>
          {contest.questions.map((q, index) => (
            <button
              key={q._id}
              onClick={() => {
                setActiveQuestion(index);
                setCheckMessage('');
              }}
              className={`flex items-center gap-3 px-4 py-4 text-left border-b border-gray-800 transition ${activeQuestion === index
                  ? 'bg-gray-800 border-l-2 border-l-blue-500'
                  : 'hover:bg-gray-800'
                }`}
            >
              <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${submissions[index] === 'accepted'
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-700 text-gray-300'
                }`}>
                {submissions[index] === 'accepted' ? '✓' : index + 1}
              </span>
              <div>
                <p className="text-sm font-semibold text-white truncate w-40">
                  {q.title}
                </p>
                <p className={`text-xs ${q.difficulty === 'easy'
                    ? 'text-green-400'
                    : q.difficulty === 'medium'
                      ? 'text-yellow-400'
                      : 'text-red-400'
                  }`}>
                  {q.difficulty} · {q.score}pts
                </p>
              </div>
            </button>
          ))}

          {/* Score Summary */}
          <div className="mt-auto p-4 border-t border-gray-700">
            <p className="text-gray-400 text-xs mb-1">Your Score</p>
            <p className="text-2xl font-bold text-green-400">
              {Object.keys(submissions).length > 0
                ? contest.questions
                  .filter((_, i) => submissions[i] === 'accepted')
                  .reduce((sum, q) => sum + q.score, 0)
                : 0}
              <span className="text-gray-500 text-sm font-normal"> / 1000</span>
            </p>
            <p className="text-gray-500 text-xs mt-1">
              {Object.values(submissions).filter((s) => s === 'accepted').length} / 4 solved
            </p>
          </div>
        </div>

        {/* Right — Question Detail */}
        <div className="flex-1 overflow-y-auto p-8">

          {/* Question Header */}
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">
                {currentQuestion.title}
              </h2>
              <div className="flex gap-3">
                <span className={`text-xs px-3 py-1 rounded-full font-semibold ${currentQuestion.difficulty === 'easy'
                    ? 'text-green-400 bg-green-400/10'
                    : currentQuestion.difficulty === 'medium'
                      ? 'text-yellow-400 bg-yellow-400/10'
                      : 'text-red-400 bg-red-400/10'
                  }`}>
                  {currentQuestion.difficulty.toUpperCase()}
                </span>
                <span className="text-xs px-3 py-1 rounded-full text-blue-400 bg-blue-400/10 font-semibold">
                  {currentQuestion.score} pts
                </span>
              </div>
            </div>

            {/* Solved Badge */}
            {submissions[activeQuestion] === 'accepted' && (
              <div className="bg-green-500/10 border border-green-500/30 rounded-xl px-4 py-2 text-green-400 font-semibold text-sm">
                ✅ Solved
              </div>
            )}
          </div>

          {/* Question Description */}
          <div className="bg-gray-900 rounded-xl p-6 mb-6 text-gray-300 leading-relaxed">
            {currentQuestion.description}
          </div>

          {/* Action Buttons */}
          {submissions[activeQuestion] !== 'accepted' && (
            <div className="flex flex-col gap-4">

              {/* Step 1 */}
              <div className="bg-gray-900 rounded-xl p-5 border border-gray-700">
                <p className="text-gray-400 text-sm font-semibold mb-3">
                  Step 1 — Solve on Codeforces
                </p>
                <button
                  onClick={() => handleSolveOnCodeforces(currentQuestion)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-bold transition flex items-center gap-2"
                >
                  Solve on Codeforces →
                </button>
                <p className="text-gray-600 text-xs mt-2">
                  Opens in a new tab. Solve and get accepted there first.
                </p>
              </div>

              {/* Step 2 */}
              <div className="bg-gray-900 rounded-xl p-5 border border-gray-700">
                <p className="text-gray-400 text-sm font-semibold mb-3">
                  Step 2 — Verify Your Submission
                </p>
                <button
                  onClick={() => handleCheckSubmission(currentQuestion._id, activeQuestion)}
                  disabled={checking}
                  className="bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white px-6 py-3 rounded-lg font-bold transition flex items-center gap-2"
                >
                  {checking ? 'Checking Codeforces...' : 'Check My Submission ✓'}
                </button>
                <p className="text-gray-600 text-xs mt-2">
                  We'll verify your accepted submission automatically.
                </p>
              </div>

              {/* Result Message */}
              {checkMessage && (
                <div className={`rounded-xl p-4 text-sm font-semibold ${checkMessage.startsWith('✅')
                    ? 'bg-green-500/10 border border-green-500/30 text-green-400'
                    : 'bg-red-500/10 border border-red-500/30 text-red-400'
                  }`}>
                  {checkMessage}
                </div>
              )}

            </div>
          )}

          {/* Already Solved */}
          {submissions[activeQuestion] === 'accepted' && (
            <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-6 text-center">
              <p className="text-green-400 text-xl font-bold mb-2">🎉 Problem Solved!</p>
              <p className="text-gray-400 text-sm">
                You earned {currentQuestion.score} points for this problem.
              </p>
              {activeQuestion < contest.questions.length - 1 && (
                <button
                  onClick={() => setActiveQuestion(activeQuestion + 1)}
                  className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-bold transition"
                >
                  Next Question →
                </button>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default ContestRoomPage;