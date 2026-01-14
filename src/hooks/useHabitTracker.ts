import { useState, useEffect, useCallback } from 'react';
import { format, parseISO, startOfDay, differenceInDays } from 'date-fns';
import { storage } from '../lib/localStorage';

export interface StreakStats {
  currentStreak: number;
  longestStreak: number;
  totalDays: number;
  thisMonthDays: number;
  thisMonthTotal: number;
  thisMonthPercent: number;
}

export const useHabitTracker = () => {
  const [dates, setDates] = useState<string[]>([]);
  const [savingsAmount, setSavingsAmount] = useState<number>(0);
  const [stats, setStats] = useState<StreakStats>({
    currentStreak: 0,
    longestStreak: 0,
    totalDays: 0,
    thisMonthDays: 0,
    thisMonthTotal: 0,
    thisMonthPercent: 0,
  });

  const loadData = useCallback(async () => {
    const data = await storage.getAllData();
    setDates(data.dates);
    setSavingsAmount(data.savingsAmount);
  }, []);

  useEffect(() => {
    loadData();
    
    // Подписка на изменения Firebase для синхронизации в реальном времени
    let unsubscribe: (() => void) | null = null;
    
    if (storage.isSyncEnabled()) {
      import('../lib/firebase').then(({ firebaseSync }) => {
        unsubscribe = firebaseSync.subscribe((syncData) => {
          if (syncData) {
            setDates(syncData.dates);
            setSavingsAmount(syncData.savingsAmount);
          }
        });
      });
    }
    
    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, [loadData]);

  const calculateStreak = useCallback((datesList: string[]): number => {
    if (datesList.length === 0) return 0;

    const sortedDates = [...datesList]
      .map(d => startOfDay(parseISO(d)))
      .sort((a, b) => b.getTime() - a.getTime());

    let streak = 0;
    const today = startOfDay(new Date());
    let expectedDate = today;

    for (const date of sortedDates) {
      const diff = differenceInDays(expectedDate, date);
      if (diff === 0 || diff === 1) {
        streak++;
        expectedDate = date;
      } else {
        break;
      }
    }

    // Если последняя дата не сегодня и не вчера, стрик сброшен
    if (sortedDates.length > 0) {
      const lastDate = sortedDates[0];
      const daysSinceLast = differenceInDays(today, lastDate);
      if (daysSinceLast > 1) {
        return 0;
      }
    }

    return streak;
  }, []);

  const calculateLongestStreak = useCallback((datesList: string[]): number => {
    if (datesList.length === 0) return 0;

    const sortedDates = [...datesList]
      .map(d => startOfDay(parseISO(d)))
      .sort((a, b) => a.getTime() - b.getTime());

    let longestStreak = 1;
    let currentStreak = 1;

    for (let i = 1; i < sortedDates.length; i++) {
      const diff = differenceInDays(sortedDates[i], sortedDates[i - 1]);
      if (diff === 1) {
        currentStreak++;
        longestStreak = Math.max(longestStreak, currentStreak);
      } else {
        currentStreak = 1;
      }
    }

    return longestStreak;
  }, []);

  const calculateMonthStats = useCallback((datesList: string[]): { days: number; total: number; percent: number } => {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const today = startOfDay(now);
    const monthStart = startOfDay(startOfMonth);
    const totalDaysInMonth = differenceInDays(today, monthStart) + 1;

    const monthDates = datesList.filter(dateStr => {
      const date = parseISO(dateStr);
      return date >= monthStart && date <= today;
    });

    return {
      days: monthDates.length,
      total: totalDaysInMonth,
      percent: totalDaysInMonth > 0 ? Math.round((monthDates.length / totalDaysInMonth) * 100) : 0,
    };
  }, []);

  useEffect(() => {
    const currentStreak = calculateStreak(dates);
    const longestStreak = calculateLongestStreak(dates);
    const monthStats = calculateMonthStats(dates);

    setStats({
      currentStreak,
      longestStreak,
      totalDays: dates.length,
      thisMonthDays: monthStats.days,
      thisMonthTotal: monthStats.total,
      thisMonthPercent: monthStats.percent,
    });
  }, [dates, calculateStreak, calculateLongestStreak, calculateMonthStats]);

  const markToday = useCallback(async () => {
    const today = format(new Date(), 'yyyy-MM-dd');
    if (!dates.includes(today)) {
      await storage.saveDate(today);
      await loadData();
    }
  }, [dates, loadData]);

  const unmarkToday = useCallback(async () => {
    const today = format(new Date(), 'yyyy-MM-dd');
    if (dates.includes(today)) {
      await storage.removeDate(today);
      await loadData();
    }
  }, [dates, loadData]);

  const updateSavings = useCallback(async (amount: number) => {
    await storage.setSavingsAmount(amount);
    setSavingsAmount(amount);
  }, []);

  const isTodayMarked = dates.includes(format(new Date(), 'yyyy-MM-dd'));

  return {
    dates,
    savingsAmount,
    stats,
    markToday,
    unmarkToday,
    updateSavings,
    isTodayMarked,
  };
};
