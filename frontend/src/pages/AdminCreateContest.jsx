import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosInstance.js';
import { useAuth } from '../context/AuthContext.jsx';

const AdminCreateContest = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const [contestData, setContestData] = useState({
    title: '',
    description: '',
    startTime: '',
    prizes: {
      first: '',
      second: '',
      third: '',
    },
  });

  const [questions, setQuestions] = useState([
    { title: '', description: '', difficulty: 'easy', score: 100, codeforcesContestId: '', codeforcesIndex: 'A', codeforcesUrl: '' },
    { title: '', description: '', difficulty: 'medium', score: 200, codeforcesContestId: '', codeforcesIndex: 'B', codeforcesUrl: '' },
    { title: '', description: '', difficulty: 'medium', score: 300, codeforcesContestId: '', codeforcesIndex: 'C', codeforcesUrl: '' },
    { title: '', description: '', difficulty: 'hard', score: 400, codeforcesContestId: '', codeforcesIndex: 'D', codeforcesUrl: '' },
  ]);// Guard — admin only
  if (user?.role !== 'admin') {
    return (
      <div className="min-h-screen bg-gray-950  flex items-center justify-center">
        <p className="text-red-400 text-xl">Access Denied — Admins Only</p>
      </div>
    );
  }

  const handleContestChange = (field, value) => {
    setContestData((prev) => ({ ...prev, [field]: value }));
  };

  const handlePrizeChange = (place, value) => {
    setContestData((prev) => ({
      ...prev,
      prizes: { ...prev.prizes, [place]: value },
    }));
  };

  const handleQuestionChange = (index, field, value) => {
    setQuestions((prev) =>
      prev.map((q, i) => (i === index ? { ...q, [field]: value } : q))
    );
  };

  const handleSubmit = async () => {
    // Basic validation
    if (!contestData.title || !contestData.description || !contestData.startTime) {
      setIsError(true);
      setMessage('Please fill in all contest details');
      return;
    }

    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];
      if (!q.title || !q.description || !q.codeforcesContestId || !q.codeforcesUrl) {
        setIsError(true);
        setMessage(`Please fill in all fields for Question ${i + 1}`);
        return;
      }
    }

    setLoading(true);
    setMessage('');

    try {
      const payload = {
        ...contestData,
        questions: questions.map((q) => ({
          ...q,
          codeforcesContestId: Number(q.codeforcesContestId),
        })),
      };

      await api.post('/contests/create', payload);

      setIsError(false);
      setMessage('✅ Contest created successfully!');
      setTimeout(() => navigate('/contests'), 2000);
    } catch (err) {
      setIsError(true);
      setMessage(err.response?.data?.message || 'Failed to create contest');
    } finally {
      setLoading(false);
    }
  };return (
    <div className="min-h-screen bg-gray-950 text-white px-6 py-10 pt-24 max-w-4xl mx-auto">

      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Create Weekly Contest</h1>
          <p className="text-gray-400 mt-1">Fill in contest details and 4 questions</p>
        </div>
        <span className="bg-red-500/10 text-red-400 px-3 py-1 rounded-full text-xs font-semibold">
          ADMIN
        </span>
      </div>

      {/* Contest Info */}
      <div className="bg-gray-900 rounded-2xl p-6 border border-gray-700 mb-6">
        <h2 className="text-lg font-bold mb-4">Contest Details</h2>

        <div className="flex flex-col gap-4">
          <div>
            <label className="text-gray-400 text-sm mb-1 block">Contest Title</label>
            <input
              type="text"
              value={contestData.title}
              onChange={(e) => handleContestChange('title', e.target.value)}
              placeholder="e.g. Weekly Contest 01"
              className="w-full bg-gray-800 border border-gray-600 text-white px-4 py-3 rounded-xl outline-none focus:border-blue-500 transition placeholder-gray-500"
            />
          </div>

          <div>
            <label className="text-gray-400 text-sm mb-1 block">Description</label>
            <textarea
              value={contestData.description}
              onChange={(e) => handleContestChange('description', e.target.value)}
              placeholder="Describe the contest..."
              rows={3}
              className="w-full bg-gray-800 border border-gray-600 text-white px-4 py-3 rounded-xl outline-none focus:border-blue-500 transition placeholder-gray-500 resize-none"
            />
          </div>

          <div>
            <label className="text-gray-400 text-sm mb-1 block">
              Start Time
              <span className="text-gray-600 ml-2">(pick Sunday 10:00 AM)</span>
            </label>
            <input
              type="datetime-local"
              value={contestData.startTime}
              onChange={(e) => handleContestChange('startTime', e.target.value)}
              className="w-full bg-gray-800 border border-gray-600 text-white px-4 py-3 rounded-xl outline-none focus:border-blue-500 transition"
            />
          </div>

          {/* Prizes */}
          <div>
            <label className="text-gray-400 text-sm mb-2 block">Prizes</label>
            <div className="grid grid-cols-3 gap-3">
              {['first', 'second', 'third'].map((place, i) => (
                <div key={place}>
                  <label className="text-xs text-gray-500 mb-1 block">
                    {i === 0 ? '🥇' : i === 1 ? '🥈' : '🥉'} {place.charAt(0).toUpperCase() + place.slice(1)}
                  </label>
                  <input
                    type="text"
                    value={contestData.prizes[place]}
                    onChange={(e) => handlePrizeChange(place, e.target.value)}
                    placeholder="e.g. ₹500"
                    className="w-full bg-gray-800 border border-gray-600 text-white px-3 py-2 rounded-xl outline-none focus:border-blue-500 transition placeholder-gray-500 text-sm"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>{/* Questions */}
      <div className="flex flex-col gap-4 mb-6">
        {questions.map((q, index) => (
          <div
            key={index}
            className="bg-gray-900 rounded-2xl p-6 border border-gray-700"
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold">Question {index + 1}</h2>
              <div className="flex gap-2">
                <span className={`text-xs px-3 py-1 rounded-full font-semibold ${
                  q.difficulty === 'easy'
                    ? 'text-green-400 bg-green-400/10'
                    : q.difficulty === 'medium'
                    ? 'text-yellow-400 bg-yellow-400/10'
                    : 'text-red-400 bg-red-400/10'
                }`}>
                  {q.difficulty.toUpperCase()}
                </span>
                <span className="text-xs px-3 py-1 rounded-full text-blue-400 bg-blue-400/10 font-semibold">
                  {q.score} pts
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <div>
                <label className="text-gray-400 text-sm mb-1 block">Question Title</label>
                <input
                  type="text"
                  value={q.title}
                  onChange={(e) => handleQuestionChange(index, 'title', e.target.value)}
                  placeholder="e.g. Two Sum"
                  className="w-full bg-gray-800 border border-gray-600 text-white px-4 py-3 rounded-xl outline-none focus:border-blue-500 transition placeholder-gray-500"
                />
              </div>

              <div>
                <label className="text-gray-400 text-sm mb-1 block">Description</label>
                <textarea
                  value={q.description}
                  onChange={(e) => handleQuestionChange(index, 'description', e.target.value)}
                  placeholder="Describe the problem..."
                  rows={2}
                  className="w-full bg-gray-800 border border-gray-600 text-white px-4 py-3 rounded-xl outline-none focus:border-blue-500 transition placeholder-gray-500 resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-gray-400 text-sm mb-1 block">
                    Codeforces Contest ID
                    <span className="text-gray-600 ml-1">(e.g. 1234)</span>
                  </label>
                  <input
                    type="number"
                    value={q.codeforcesContestId}
                    onChange={(e) => handleQuestionChange(index, 'codeforcesContestId', e.target.value)}
                    placeholder="1234"
                    className="w-full bg-gray-800 border border-gray-600 text-white px-4 py-3 rounded-xl outline-none focus:border-blue-500 transition placeholder-gray-500"
                  />
                </div>
                <div>
                  <label className="text-gray-400 text-sm mb-1 block">
                    Problem Index
                    <span className="text-gray-600 ml-1">(e.g. A, B, C, D)</span>
                  </label>
                  <input
                    type="text"
                    value={q.codeforcesIndex}
                    onChange={(e) => handleQuestionChange(index, 'codeforcesIndex', e.target.value.toUpperCase())}
                    placeholder="A"
                    className="w-full bg-gray-800 border border-gray-600 text-white px-4 py-3 rounded-xl outline-none focus:border-blue-500 transition placeholder-gray-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-gray-400 text-sm mb-1 block">
                  Codeforces URL
                </label>
                <input
                  type="text"
                  value={q.codeforcesUrl}
                  onChange={(e) => handleQuestionChange(index, 'codeforcesUrl', e.target.value)}
                  placeholder="https://codeforces.com/problemset/problem/1234/A"
                  className="w-full bg-gray-800 border border-gray-600 text-white px-4 py-3 rounded-xl outline-none focus:border-blue-500 transition placeholder-gray-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-gray-400 text-sm mb-1 block">Difficulty</label>
                  <select
                    value={q.difficulty}
                    onChange={(e) => handleQuestionChange(index, 'difficulty', e.target.value)}
                    className="w-full bg-gray-800 border border-gray-600 text-white px-4 py-3 rounded-xl outline-none focus:border-blue-500 transition"
                  >
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                  </select>
                </div>
                <div>
                  <label className="text-gray-400 text-sm mb-1 block">Score</label>
                  <input
                    type="number"
                    value={q.score}
                    onChange={(e) => handleQuestionChange(index, 'score', Number(e.target.value))}
                    className="w-full bg-gray-800 border border-gray-600 text-white px-4 py-3 rounded-xl outline-none focus:border-blue-500 transition"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>{/* Result Message */}
      {message && (
        <div className={`rounded-xl px-4 py-3 text-sm font-semibold mb-4 ${
          isError
            ? 'bg-red-500/10 border border-red-500/30 text-red-400'
            : 'bg-green-500/10 border border-green-500/30 text-green-400'
        }`}>
          {message}
        </div>
      )}

      {/* Submit */}
      <button
        onClick={handleSubmit}
        disabled={loading}
        className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white py-4 rounded-xl font-bold text-lg transition mb-10"
      >
        {loading ? 'Creating Contest...' : 'Create Contest 🚀'}
      </button>

    </div>
  );
};

export default AdminCreateContest;