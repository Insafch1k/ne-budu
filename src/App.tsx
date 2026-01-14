import { useState, useEffect } from 'react';
import { useHabitTracker } from './hooks/useHabitTracker';
import { LoginScreen } from './components/LoginScreen';
import { StreakCounter } from './components/StreakCounter';
import { TrackerButton } from './components/TrackerButton';
import { HeatCalendar } from './components/HeatCalendar';
import { StatsCards } from './components/StatsCards';
import { ShareButton } from './components/ShareButton';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isChecking, setIsChecking] = useState(true);

  const {
    dates,
    savingsAmount,
    stats,
    markToday,
    unmarkToday,
    updateSavings,
    isTodayMarked,
  } = useHabitTracker();

  useEffect(() => {
    // Проверяем аутентификацию при загрузке
    const checkAuth = () => {
      const authStatus = localStorage.getItem('isAuthenticated');
      const authTimestamp = localStorage.getItem('authTimestamp');
      
      // Проверяем, не истекла ли сессия (24 часа)
      if (authStatus === 'true' && authTimestamp) {
        const timestamp = parseInt(authTimestamp, 10);
        const hoursSinceAuth = (Date.now() - timestamp) / (1000 * 60 * 60);
        
        if (hoursSinceAuth < 24) {
          setIsAuthenticated(true);
        } else {
          localStorage.removeItem('isAuthenticated');
          localStorage.removeItem('authTimestamp');
        }
      }
      
      setIsChecking(false);
    };

    checkAuth();
  }, []);

  const handleLogin = async () => {
    setIsAuthenticated(true);
    // Включаем синхронизацию после входа
    const { storage } = await import('./lib/localStorage');
    storage.enableSync();
  };

  // Показываем экран загрузки
  if (isChecking) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-white text-xl">Загрузка...</div>
      </div>
    );
  }

  // Показываем экран входа, если не авторизован
  if (!isAuthenticated) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  // Service Worker регистрируется автоматически через vite-plugin-pwa

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Градиентный фон в зависимости от стрика */}
      <div
        className={`fixed inset-0 transition-all duration-1000 ${
          stats.currentStreak >= 90
            ? 'bg-gradient-to-br from-green-900/20 via-emerald-900/20 to-teal-900/20'
            : stats.currentStreak >= 30
            ? 'bg-gradient-to-br from-green-800/20 via-emerald-800/20 to-green-900/20'
            : stats.currentStreak >= 7
            ? 'bg-gradient-to-br from-green-700/20 via-green-800/20 to-emerald-800/20'
            : ''
        }`}
      />

      <div className="relative z-10 container mx-auto px-4 py-8 md:py-12 max-w-6xl">
        {/* Заголовок */}
        <header className="text-center mb-8 md:mb-12">
          <h1 className="text-4xl md:text-6xl font-black text-white mb-2 bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
            Не Ставлю Дни
          </h1>
          <p className="text-slate-400 text-sm md:text-base">
            Трекер дней без ставок на букмекерских сайтах
          </p>
        </header>

        {/* Главный счетчик стрика */}
        <div className="mb-8 md:mb-12">
          <StreakCounter streak={stats.currentStreak} />
        </div>

        {/* Кнопка трекера */}
        <div className="mb-8 md:mb-12">
          <TrackerButton
            isMarked={isTodayMarked}
            onMark={markToday}
            onUnmark={unmarkToday}
          />
        </div>

        {/* Статистика */}
        <div className="mb-8 md:mb-12">
          <StatsCards
            stats={stats}
            savingsAmount={savingsAmount}
            onSavingsChange={updateSavings}
          />
        </div>

        {/* Календарь */}
        <div className="mb-8 md:mb-12">
          <HeatCalendar dates={dates} />
        </div>

        {/* Кнопка поделиться */}
        <div className="mb-8">
          <ShareButton stats={stats} />
        </div>

        {/* Футер */}
        <footer className="text-center text-slate-500 text-sm mt-12 pb-8">
          <p>Твоя свобода начинается сегодня 💚</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
