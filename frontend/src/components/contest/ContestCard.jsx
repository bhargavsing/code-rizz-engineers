import { useNavigate } from 'react-router-dom';

const ContestCard = ({ contest }) => {
  const navigate = useNavigate();

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-green-400 bg-green-400/10';
      case 'upcoming': return 'text-yellow-400 bg-yellow-400/10';
      case 'ended': return 'text-gray-400 bg-gray-400/10';
      default: return '';
    }
  };return (
    <div className="bg-gray-900 border border-gray-700 rounded-xl p-6 hover:border-blue-500 transition-all duration-300">
      
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-white font-bold text-xl">{contest.title}</h3>
        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${getStatusColor(contest.status)}`}>
          {contest.status.toUpperCase()}
        </span>
      </div>

      {/* Description */}
      <p className="text-gray-400 text-sm mb-4 line-clamp-2">
        {contest.description}
      </p>

      {/* Info Row */}
      <div className="flex gap-4 text-sm text-gray-400 mb-4">
        <span>⏱️ 90 mins</span>
        <span>📝 4 Questions</span>
        <span>🏆 {contest.prizes?.first || 'TBD'}</span>
      </div>

      {/* Time */}
      <div className="text-sm text-gray-500 mb-5">
        🕙 {new Date(contest.startTime).toLocaleString('en-IN', {
          weekday: 'long',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          timeZone: 'Asia/Kolkata',
        })}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        {contest.status === 'upcoming' && (
          <button
            onClick={() => navigate(`/contests/${contest._id}`)}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold transition"
          >
            Register
          </button>
        )}
        {contest.status === 'active' && (
          <button
            onClick={() => navigate(`/contests/${contest._id}`)}
            className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-semibold transition"
          >
            Join Now →
          </button>
        )}
        {contest.status === 'ended' && (
          <>
            <button
              onClick={() => navigate(`/contests/${contest._id}/leaderboard`)}
              className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-2 rounded-lg font-semibold transition"
            >
              Leaderboard
            </button>
            {contest.isVirtualAvailable && (
              <button
                onClick={() => navigate(`/contests/${contest._id}`)}
                className="flex-1 bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg font-semibold transition"
              >
                Virtual
              </button>
            )}
          </>
        )}
      </div>

    </div>
  );
};

export default ContestCard;