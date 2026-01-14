import { format, startOfMonth, endOfMonth, eachDayOfInterval, isToday, parseISO, differenceInDays, startOfDay } from 'date-fns';
import { ru } from 'date-fns/locale';

interface HeatCalendarProps {
  dates: string[];
}

export const HeatCalendar = ({ dates }: HeatCalendarProps) => {
  const today = new Date();
  const monthStart = startOfMonth(today);
  const monthEnd = endOfMonth(today);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const getStreakLength = (date: Date): number => {
    const dateStr = format(date, 'yyyy-MM-dd');
    if (!dates.includes(dateStr)) return 0;

    const sortedDates = [...dates]
      .map(d => startOfDay(parseISO(d)))
      .sort((a, b) => a.getTime() - b.getTime());

    const currentDate = startOfDay(date);
    let streak = 1;

    // Находим индекс текущей даты
    const currentIndex = sortedDates.findIndex(d => d.getTime() === currentDate.getTime());
    if (currentIndex === -1) return 0;

    // Проверяем дни до текущей даты (обратный порядок)
    for (let i = currentIndex - 1; i >= 0; i--) {
      const diff = differenceInDays(currentDate, sortedDates[i]);
      if (diff === streak) {
        streak++;
      } else {
        break;
      }
    }

    // Проверяем дни после текущей даты
    for (let i = currentIndex + 1; i < sortedDates.length; i++) {
      const diff = differenceInDays(sortedDates[i], currentDate);
      if (diff === streak) {
        streak++;
      } else {
        break;
      }
    }

    return streak;
  };

  const getColorClass = (streak: number): string => {
    if (streak === 0) return 'bg-slate-800/30 border-slate-700/50';
    if (streak === 1) return 'bg-green-500/20 border-green-500/30';
    if (streak < 7) return 'bg-green-500/40 border-green-500/50';
    if (streak < 30) return 'bg-green-500/60 border-green-500/70';
    if (streak < 90) return 'bg-green-500/80 border-green-500/90';
    return 'bg-green-500 border-green-400';
  };

  const getDayLabel = (date: Date): string => {
    return format(date, 'd', { locale: ru });
  };

  // Находим первый день недели месяца
  const firstDayOfWeek = monthStart.getDay();
  const adjustedFirstDay = firstDayOfWeek === 0 ? 6 : firstDayOfWeek - 1; // Понедельник = 0

  return (
    <div className="bg-slate-800/40 backdrop-blur-xl rounded-2xl p-4 md:p-6 border border-slate-700/50">
      <div className="text-center mb-4">
        <h3 className="text-xl md:text-2xl font-bold text-white mb-1">
          {format(today, 'LLLL yyyy', { locale: ru })}
        </h3>
        <p className="text-sm text-slate-400">Календарь активности</p>
      </div>

      <div className="grid grid-cols-7 gap-1 md:gap-2">
        {/* Заголовки дней недели */}
        {['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'].map((day, idx) => (
          <div
            key={idx}
            className="text-center text-xs md:text-sm font-semibold text-slate-400 py-2"
          >
            {day}
          </div>
        ))}

        {/* Пустые ячейки до первого дня месяца */}
        {Array.from({ length: adjustedFirstDay }).map((_, idx) => (
          <div key={`empty-${idx}`} className="aspect-square" />
        ))}

        {/* Дни месяца */}
        {daysInMonth.map((date) => {
          const streak = getStreakLength(date);
          const isCurrentDay = isToday(date);
          const isMarked = dates.includes(format(date, 'yyyy-MM-dd'));

          return (
            <div
              key={date.toISOString()}
              className={`
                aspect-square rounded-lg border-2 transition-all duration-200
                ${getColorClass(streak)}
                ${isCurrentDay ? 'ring-2 ring-green-400 ring-offset-2 ring-offset-slate-800' : ''}
                flex items-center justify-center text-xs md:text-sm font-semibold
                ${isMarked ? 'text-white' : 'text-slate-400'}
                hover:scale-110 cursor-pointer
              `}
              title={`${format(date, 'd MMMM', { locale: ru })} - стрик: ${streak} дней`}
            >
              {getDayLabel(date)}
            </div>
          );
        })}
      </div>

      {/* Легенда */}
      <div className="mt-4 pt-4 border-t border-slate-700/50">
        <div className="flex items-center justify-center gap-2 md:gap-4 text-xs md:text-sm">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded bg-slate-800/30 border border-slate-700/50" />
            <span className="text-slate-400">Нет</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded bg-green-500/40 border border-green-500/50" />
            <span className="text-slate-400">1-6 дней</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded bg-green-500/80 border border-green-500/90" />
            <span className="text-slate-400">7-29 дней</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded bg-green-500 border border-green-400" />
            <span className="text-slate-400">30+ дней</span>
          </div>
        </div>
      </div>
    </div>
  );
};
