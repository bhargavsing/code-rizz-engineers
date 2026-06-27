import { useNavigate } from 'react-router-dom';

const ContestCard = ({ contest }) => {
  const navigate = useNavigate();

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-green-400 bg-green-400/10';
      case 'upcoming': return 'text-amber-500 bg-amber-500/10';
      case 'ended': return 'text-gray-500 bg-gray-500/10';
      default: return '';
    }
  };

  return (
    <div
      className="rounded-2xl border p-6 shadow-md backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5"
      style={{ backgroundColor: 'var(--contest-card)', borderColor: 'var(--contest-border)' }}
    >
      
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-bold" style={{ color: 'var(--contest-text)' }}>{contest.title}</h3>
        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${getStatusColor(contest.status)}`}>
          {contest.status.toUpperCase()}
        </span>
      </div>

      {/* Description */}
      <p className="mb-4 line-clamp-2 text-sm" style={{ color: 'var(--contest-muted)' }}>
        {contest.description}
      </p>

      {/* Info Row */}
      <div className="mb-4 flex flex-wrap gap-4 text-sm" style={{ color: 'var(--contest-muted)' }}>
        <span>⏱️ 90 mins</span>
        <span>📝 4 Questions</span>
        <span>🏆 {contest.prizes?.first || 'TBD'}</span>
      </div>

      {/* Time */}
      <div className="mb-5 text-sm" style={{ color: 'var(--contest-muted)' }}>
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
            className="flex-1 rounded-lg py-2 font-semibold text-white transition hover:opacity-90"
            style={{ backgroundColor: 'var(--contest-accent)' }}
          >
            Register
          </button>
        )}
        {contest.status === 'active' && (
          <button
            onClick={() => navigate(`/contests/${contest._id}`)}
            className="flex-1 rounded-lg py-2 font-semibold text-white transition hover:opacity-90"
            style={{ backgroundColor: 'var(--contest-accent)' }}
          >
            Join Now →
          </button>
        )}
        {contest.status === 'ended' && (
          <>
            <button
              onClick={() => navigate(`/contests/${contest._id}/leaderboard`)}
              className="flex-1 rounded-lg border py-2 font-semibold transition hover:opacity-80"
              style={{
                backgroundColor: 'transparent',
                borderColor: 'var(--contest-border)',
                color: 'var(--contest-text)',
              }}
            >
              Leaderboard
            </button>
            {contest.isVirtualAvailable && (
              <button
                onClick={() => navigate(`/contests/${contest._id}`)}
                className="flex-1 rounded-lg py-2 font-semibold text-white transition hover:opacity-90"
                style={{ backgroundColor: 'var(--contest-accent)' }}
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
