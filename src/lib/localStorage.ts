import { firebaseSync } from './firebase';

const STORAGE_KEY = 'habit-tracker-dates';
const SAVINGS_KEY = 'habit-tracker-savings';
const SYNC_ENABLED_KEY = 'sync-enabled';

export interface HabitData {
  dates: string[];
  savingsAmount: number;
}

// Проверка, включена ли синхронизация
const isSyncEnabled = (): boolean => {
  return localStorage.getItem(SYNC_ENABLED_KEY) === 'true';
};

// Сохранение в localStorage (fallback)
const saveToLocalStorage = (dates: string[], savings: number): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(dates));
  localStorage.setItem(SAVINGS_KEY, savings.toString());
};

// Загрузка из localStorage (fallback)
const loadFromLocalStorage = (): HabitData => {
  try {
    const datesData = localStorage.getItem(STORAGE_KEY);
    const savingsData = localStorage.getItem(SAVINGS_KEY);
    return {
      dates: datesData ? JSON.parse(datesData) : [],
      savingsAmount: savingsData ? parseFloat(savingsData) : 0,
    };
  } catch {
    return { dates: [], savingsAmount: 0 };
  }
};

export const storage = {
  async getDates(): Promise<string[]> {
    if (isSyncEnabled()) {
      try {
        const syncData = await firebaseSync.getData();
        if (syncData) {
          // Синхронизируем с localStorage
          saveToLocalStorage(syncData.dates, syncData.savingsAmount);
          return syncData.dates;
        }
      } catch (error) {
        console.error('Ошибка синхронизации, используем localStorage:', error);
      }
    }
    return loadFromLocalStorage().dates;
  },

  async saveDate(date: string): Promise<void> {
    const dates = await this.getDates();
    if (!dates.includes(date)) {
      dates.push(date);
      dates.sort();
      
      // Сохраняем локально
      const savings = await this.getSavingsAmount();
      saveToLocalStorage(dates, savings);
      
      // Синхронизируем с Firebase
      if (isSyncEnabled()) {
        await firebaseSync.saveData({
          dates,
          savingsAmount: savings,
          lastUpdated: Date.now(),
        });
      }
    }
  },

  async removeDate(date: string): Promise<void> {
    const dates = await this.getDates();
    const filtered = dates.filter(d => d !== date);
    
    // Сохраняем локально
    const savings = await this.getSavingsAmount();
    saveToLocalStorage(filtered, savings);
    
    // Синхронизируем с Firebase
    if (isSyncEnabled()) {
      await firebaseSync.saveData({
        dates: filtered,
        savingsAmount: savings,
        lastUpdated: Date.now(),
      });
    }
  },

  async getSavingsAmount(): Promise<number> {
    if (isSyncEnabled()) {
      try {
        const syncData = await firebaseSync.getData();
        if (syncData) {
          // Синхронизируем с localStorage
          saveToLocalStorage(syncData.dates, syncData.savingsAmount);
          return syncData.savingsAmount;
        }
      } catch (error) {
        console.error('Ошибка синхронизации, используем localStorage:', error);
      }
    }
    return loadFromLocalStorage().savingsAmount;
  },

  async setSavingsAmount(amount: number): Promise<void> {
    // Сохраняем локально
    const dates = await this.getDates();
    saveToLocalStorage(dates, amount);
    
    // Синхронизируем с Firebase
    if (isSyncEnabled()) {
      await firebaseSync.saveData({
        dates,
        savingsAmount: amount,
        lastUpdated: Date.now(),
      });
    }
  },

  async getAllData(): Promise<HabitData> {
    if (isSyncEnabled()) {
      try {
        const syncData = await firebaseSync.getData();
        if (syncData) {
          // Синхронизируем с localStorage
          saveToLocalStorage(syncData.dates, syncData.savingsAmount);
          return {
            dates: syncData.dates,
            savingsAmount: syncData.savingsAmount,
          };
        }
      } catch (error) {
        console.error('Ошибка синхронизации, используем localStorage:', error);
      }
    }
    return loadFromLocalStorage();
  },

  // Включить синхронизацию
  enableSync(): void {
    localStorage.setItem(SYNC_ENABLED_KEY, 'true');
  },

  // Отключить синхронизацию
  disableSync(): void {
    localStorage.setItem(SYNC_ENABLED_KEY, 'false');
  },

  // Проверить статус синхронизации
  isSyncEnabled(): boolean {
    return isSyncEnabled();
  },
};
