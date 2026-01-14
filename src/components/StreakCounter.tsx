import { useEffect, useState } from 'react';

interface StreakCounterProps {
  streak: number;
}

const MOTIVATIONAL_QUOTES: Record<number, string> = {
  7: '🎉 Неделя без ставок! Ты на правильном пути!',
  30: '🔥 Месяц чистоты! Ты настоящий чемпион!',
  90: '💎 90 дней! Ты изменил свою жизнь!',
  180: '👑 Полгода! Ты невероятен!',
  365: '🏆 ГОД БЕЗ СТАВОК! Ты легенда!',
};

export const StreakCounter = ({ streak }: StreakCounterProps) => {
  const [showQuote, setShowQuote] = useState(false);
  const [quote, setQuote] = useState('');

  useEffect(() => {
    if (MOTIVATIONAL_QUOTES[streak]) {
      setQuote(MOTIVATIONAL_QUOTES[streak]);
      setShowQuote(true);
      const timer = setTimeout(() => setShowQuote(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [streak]);

  const getGradientClass = () => {
    if (streak >= 365) return 'from-purple-600 via-pink-600 to-red-600';
    if (streak >= 180) return 'from-blue-600 via-purple-600 to-pink-600';
    if (streak >= 90) return 'from-green-600 via-emerald-600 to-teal-600';
    if (streak >= 30) return 'from-green-500 via-emerald-500 to-green-600';
    if (streak >= 7) return 'from-green-400 via-green-500 to-emerald-500';
    return 'from-slate-600 via-slate-700 to-slate-800';
  };

  return (
    <div className="relative">
      <div className="text-center mb-6">
        <div className="text-sm text-slate-400 mb-2 font-medium uppercase tracking-wider">
          Текущий стрик
        </div>
        <div
          className={`text-7xl md:text-9xl font-black bg-gradient-to-br ${getGradientClass()} bg-clip-text text-transparent mb-2 transition-all duration-500`}
        >
          {streak}
        </div>
        <div className="text-lg md:text-xl text-slate-400 font-medium">
          {streak === 0
            ? 'Начни свой путь к свободе'
            : streak === 1
            ? 'день подряд'
            : streak < 5
            ? 'дня подряд'
            : 'дней подряд'}
        </div>
      </div>

      {showQuote && (
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-4 animate-scale-in z-50">
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-full shadow-2xl text-center font-semibold text-sm md:text-base whitespace-nowrap">
            {quote}
          </div>
        </div>
      )}
    </div>
  );
};
