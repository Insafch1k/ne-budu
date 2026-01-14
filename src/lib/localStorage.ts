const STORAGE_KEY = 'habit-tracker-dates';
const SAVINGS_KEY = 'habit-tracker-savings';

export interface HabitData {
  dates: string[];
  savingsAmount: number;
}

export const storage = {
  getDates(): string[] {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  saveDate(date: string): void {
    const dates = this.getDates();
    if (!dates.includes(date)) {
      dates.push(date);
      dates.sort();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(dates));
    }
  },

  removeDate(date: string): void {
    const dates = this.getDates();
    const filtered = dates.filter(d => d !== date);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  },

  getSavingsAmount(): number {
    try {
      const data = localStorage.getItem(SAVINGS_KEY);
      return data ? parseFloat(data) : 0;
    } catch {
      return 0;
    }
  },

  setSavingsAmount(amount: number): void {
    localStorage.setItem(SAVINGS_KEY, amount.toString());
  },

  getAllData(): HabitData {
    return {
      dates: this.getDates(),
      savingsAmount: this.getSavingsAmount(),
    };
  },
};
