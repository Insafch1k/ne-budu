import { StreakStats } from '../hooks/useHabitTracker';

interface StatsCardsProps {
  stats: StreakStats;
  savingsAmount: number;
  onSavingsChange: (amount: number) => void;
}

export const StatsCards = ({ stats, savingsAmount, onSavingsChange }: StatsCardsProps) => {
  const totalSaved = stats.totalDays * savingsAmount;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
      {/* Всего дней */}
      <div className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50">
        <div className="text-slate-400 text-sm font-medium mb-2">Всего чистых дней</div>
        <div className="text-4xl md:text-5xl font-black text-white mb-1">{stats.totalDays}</div>
        <div className="text-slate-500 text-xs">С начала трекинга</div>
      </div>

      {/* Лучший стрик */}
      <div className="bg-gradient-to-br from-purple-800/60 to-purple-900/60 backdrop-blur-xl rounded-2xl p-6 border border-purple-700/50">
        <div className="text-purple-300 text-sm font-medium mb-2">Лучший стрик</div>
        <div className="text-4xl md:text-5xl font-black text-white mb-1">{stats.longestStreak}</div>
        <div className="text-purple-400 text-xs">дней подряд</div>
      </div>

      {/* Месячная статистика */}
      <div className="bg-gradient-to-br from-blue-800/60 to-blue-900/60 backdrop-blur-xl rounded-2xl p-6 border border-blue-700/50">
        <div className="text-blue-300 text-sm font-medium mb-2">Этот месяц</div>
        <div className="text-4xl md:text-5xl font-black text-white mb-1">{stats.thisMonthPercent}%</div>
        <div className="text-blue-400 text-xs">
          {stats.thisMonthDays} из {stats.thisMonthTotal} дней
        </div>
      </div>

      {/* Сэкономлено */}
      <div className="bg-gradient-to-br from-emerald-800/60 to-green-900/60 backdrop-blur-xl rounded-2xl p-6 border border-emerald-700/50">
        <div className="text-emerald-300 text-sm font-medium mb-2">Сэкономлено</div>
        <div className="mb-3">
          <input
            type="number"
            value={savingsAmount || ''}
            onChange={(e) => onSavingsChange(parseFloat(e.target.value) || 0)}
            placeholder="0"
            className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-2 text-white text-lg font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
          />
          <div className="text-xs text-emerald-400 mt-1">Сумма за день (₽)</div>
        </div>
        {savingsAmount > 0 && (
          <div className="text-2xl md:text-3xl font-black text-white">
            {totalSaved.toLocaleString('ru-RU')} ₽
          </div>
        )}
      </div>
    </div>
  );
};
