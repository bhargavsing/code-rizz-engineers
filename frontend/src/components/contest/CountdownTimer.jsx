import { useState, useEffect } from 'react';

const CountdownTimer = ({ endTime, onTimeUp }) => {
  const [timeLeft, setTimeLeft] = useState('');
  const [isWarning, setIsWarning] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      const diff = new Date(endTime) - new Date();

      if (diff <= 0) {
        setTimeLeft('00:00:00');
        clearInterval(interval);
        onTimeUp && onTimeUp();
        return;
      }

      // Warning when less than 10 mins left
      if (diff < 10 * 60 * 1000) setIsWarning(true);

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const secs = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft(
        `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
      );
    }, 1000);

    return () => clearInterval(interval);
  }, [endTime]);

  return (
    <div className={`font-mono text-2xl font-bold px-6 py-2 rounded-lg ${
      isWarning
        ? 'text-red-400 bg-red-400/10 animate-pulse'
        : 'text-green-400 bg-green-400/10'
    }`}>
      ⏱️ {timeLeft}
    </div>
  );
};

export default CountdownTimer;