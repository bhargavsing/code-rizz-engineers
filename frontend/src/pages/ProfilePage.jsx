import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import api from '../api/axiosInstance.js';

const ProfilePage = () => {
  const { user } = useAuth();

  const [handle, setHandle] = useState(user?.codeforcesHandle || '');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);const handleSaveHandle = async () => {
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
  };return (
    <div className="min-h-screen bg-gray-950 text-white px-6 py-10 pt-24 max-w-3xl mx-auto">

      {/* Header */}
      <h1 className="text-3xl font-bold mb-8">Profile Settings</h1>

      {/* User Info Card */}
      <div className="bg-gray-900 rounded-2xl p-6 border border-gray-700 mb-6">
        <div className="flex items-center gap-4 mb-6">
          {user?.avatar ? (
            <img
              src={user.avatar}
              alt={user.name}
              className="w-16 h-16 rounded-full object-cover"
            />
          ) : (
            <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center text-2xl font-bold">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
          )}
          <div>
            <h2 className="text-xl font-bold">{user?.name}</h2>
            <p className="text-gray-400 text-sm">{user?.email}</p>
            <span className={`text-xs px-2 py-1 rounded-full mt-1 inline-block ${
              user?.role === 'admin'
                ? 'bg-red-500/10 text-red-400'
                : 'bg-blue-500/10 text-blue-400'
            }`}>
              {user?.role?.toUpperCase()}
            </span>
          </div>
        </div>
      </div>

      {/* Codeforces Handle Card */}
      <div className="bg-gray-900 rounded-2xl p-6 border border-gray-700 mb-6">

        {/* Card Header */}
        <div className="flex items-center gap-3 mb-2">
          <div className="w-8 h-8 bg-red-500/10 rounded-lg flex items-center justify-center">
            <span className="text-red-400 font-bold text-sm">CF</span>
          </div>
          <h3 className="text-lg font-bold">Codeforces Handle</h3>
        </div>
        <p className="text-gray-400 text-sm mb-6">
          Link your Codeforces handle to participate in contests and verify your submissions automatically.
        </p>

        {/* Already Linked Badge */}
        {user?.codeforcesHandle && (
          <div className="bg-green-500/10 border border-green-500/30 rounded-xl px-4 py-3 mb-4 flex items-center gap-2">
            <span className="text-green-400 font-semibold text-sm">
              ✅ Currently linked: <span className="font-bold">{user.codeforcesHandle}</span>
            </span>
          </div>
        )}

        {/* Input */}
        <div className="flex gap-3">
          <input
            type="text"
            value={handle}
            onChange={(e) => setHandle(e.target.value)}
            placeholder="e.g. tourist"
            className="flex-1 bg-gray-800 border border-gray-600 text-white px-4 py-3 rounded-xl outline-none focus:border-blue-500 transition placeholder-gray-500"
          />
          <button
            onClick={handleSaveHandle}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-6 py-3 rounded-xl font-bold transition"
          >
            {loading ? 'Verifying...' : 'Save'}
          </button>
        </div>

        {/* Result Message */}
        {message && (
          <div className={`mt-4 rounded-xl px-4 py-3 text-sm font-semibold ${
            isError
              ? 'bg-red-500/10 border border-red-500/30 text-red-400'
              : 'bg-green-500/10 border border-green-500/30 text-green-400'
          }`}>
            {message}
          </div>
        )}

        {/* Helper Text */}
        <p className="text-gray-600 text-xs mt-3">
          Your handle is verified against Codeforces API before saving.
          Make sure it matches exactly as shown on your Codeforces profile.
        </p>
      </div>

      {/* Contest Stats Card */}
      <div className="bg-gray-900 rounded-2xl p-6 border border-gray-700">
        <h3 className="text-lg font-bold mb-4">Contest Stats</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-gray-800 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-blue-400">0</p>
            <p className="text-gray-400 text-xs mt-1">Contests Joined</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-green-400">0</p>
            <p className="text-gray-400 text-xs mt-1">Problems Solved</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-yellow-400">0</p>
            <p className="text-gray-400 text-xs mt-1">Best Rank</p>
          </div>
        </div>
      </div>

    </div>
  );
};

export default ProfilePage;