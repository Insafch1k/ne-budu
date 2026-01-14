import { StreakStats } from '../hooks/useHabitTracker';

interface ShareButtonProps {
  stats: StreakStats;
}

export const ShareButton = ({ stats }: ShareButtonProps) => {
  const handleShare = async () => {
    const text = `У меня стрик ${stats.currentStreak} дней без ставок! 🔥\n\nВсего чистых дней: ${stats.totalDays}\nЛучший стрик: ${stats.longestStreak} дней`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Не Ставлю Дни',
          text,
        });
      } catch (err) {
        // Пользователь отменил шаринг
      }
    } else {
      // Fallback: копирование в буфер обмена
      try {
        await navigator.clipboard.writeText(text);
        alert('Текст скопирован в буфер обмена!');
      } catch (err) {
        alert('Не удалось скопировать текст');
      }
    }
  };

  if (stats.currentStreak === 0) return null;

  return (
    <button
      onClick={handleShare}
      className="w-full max-w-md mx-auto py-3 px-6 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold hover:from-blue-500 hover:to-indigo-500 transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg shadow-blue-500/30"
    >
      📤 Поделиться стриком
    </button>
  );
};
