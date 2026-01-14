import { useState } from 'react';
import confetti from 'canvas-confetti';

interface TrackerButtonProps {
  isMarked: boolean;
  onMark: () => void;
  onUnmark: () => void;
}

export const TrackerButton = ({ isMarked, onMark, onUnmark }: TrackerButtonProps) => {
  const [isAnimating, setIsAnimating] = useState(false);

  const handleClick = () => {
    if (isMarked) {
      onUnmark();
    } else {
      setIsAnimating(true);
      onMark();
      
      // Конфетти эффект
      const duration = 3000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

      const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

      const interval = setInterval(() => {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        });
        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        });
      }, 250);

      setTimeout(() => setIsAnimating(false), 500);
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`
        relative w-full max-w-md mx-auto py-6 px-8 rounded-2xl font-bold text-xl md:text-2xl
        transition-all duration-300 transform
        ${isMarked
          ? 'bg-gradient-to-r from-green-600 to-emerald-700 text-white shadow-2xl shadow-green-500/50'
          : 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-xl shadow-green-500/30 hover:shadow-2xl hover:shadow-green-500/50'
        }
        ${isAnimating ? 'scale-95' : 'hover:scale-105 active:scale-95'}
        focus:outline-none focus:ring-4 focus:ring-green-500/50
      `}
    >
      <span className="flex items-center justify-center gap-3">
        {isMarked ? (
          <>
            <span className="text-3xl">✅</span>
            <span>Сегодня не ставил</span>
          </>
        ) : (
          <>
            <span className="text-3xl">➕</span>
            <span>Отметить день</span>
          </>
        )}
      </span>
    </button>
  );
};
