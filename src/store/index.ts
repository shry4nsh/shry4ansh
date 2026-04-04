import { create } from 'zustand';
import type { Role, Transaction, FilterState, InsightsConfig } from '@/src/lib/types';
import { MOCK_TRANSACTIONS } from '@/src/lib/mockData';

interface AppState {
  // Role
  role: Role;
  setRole: (role: Role) => void;

  // Transactions
  transactions: Transaction[];
  addTransaction: (tx: Transaction) => void;
  addBatchTransactions: (txs: Transaction[]) => void;
  updateTransaction: (id: string, partial: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;

  // Filters
  filters: FilterState;
  setFilters: (partial: Partial<FilterState>) => void;
  resetFilters: () => void;

  // Insights Config
  insightsConfig: InsightsConfig;
  setInsightsConfig: (config: Partial<InsightsConfig>) => void;

  // Theme
  darkMode: boolean;
  toggleDarkMode: () => void;

  // Hydration
  _hasHydrated: boolean;
  _setHasHydrated: (v: boolean) => void;
}

const DEFAULT_FILTERS: FilterState = {
  search: '',
  type: 'all',
  category: 'all',
  month: 'all',
  account: 'all',
  status: 'all',
  sortBy: 'date',
  sortDir: 'desc',
};

const DEFAULT_INSIGHTS_CONFIG: InsightsConfig = {
  comparisonMode: 'month_over_month',
  showSavingsRate: true,
  showLargestExpense: true,
  showTopCategory: true,
  showMonthlyComparison: true,
};

export const useAppStore = create<AppState>((set) => ({
  // Role
  role: 'admin',
  setRole: (role) => {
    set({ role });
    if (typeof window !== 'undefined') {
      localStorage.setItem('finance-role', role);
    }
  },

  // Transactions
  transactions: [...MOCK_TRANSACTIONS],
  addTransaction: (tx) =>
    set((state) => {
      const updated = [tx, ...state.transactions];
      // localStorage.setItem('finance-transactions', JSON.stringify(updated));
      return { transactions: updated };
    }),
  addBatchTransactions: (txs) =>
    set((state) => {
      const updated = [...txs, ...state.transactions];
      // localStorage.setItem('finance-transactions', JSON.stringify(updated));
      return { transactions: updated };
    }),
  updateTransaction: (id, partial) =>
    set((state) => {
      const updated = state.transactions.map((tx) =>
        tx.id === id ? { ...tx, ...partial } : tx
      );
      // localStorage.setItem('finance-transactions', JSON.stringify(updated));
      return { transactions: updated };
    }),
  deleteTransaction: (id) =>
    set((state) => {
      const updated = state.transactions.filter((tx) => tx.id !== id);
      // localStorage.setItem('finance-transactions', JSON.stringify(updated));
      return { transactions: updated };
    }),

  // Filters
  filters: { ...DEFAULT_FILTERS },
  setFilters: (partial) =>
    set((state) => ({
      filters: { ...state.filters, ...partial },
    })),
  resetFilters: () => set({ filters: { ...DEFAULT_FILTERS } }),

  // Insights
  insightsConfig: { ...DEFAULT_INSIGHTS_CONFIG },
  setInsightsConfig: (partial) =>
    set((state) => ({
      insightsConfig: { ...state.insightsConfig, ...partial },
    })),

  // Theme
  darkMode: true,
  toggleDarkMode: () =>
    set((state) => {
      const newVal = !state.darkMode;
      if (typeof window !== 'undefined') {
        localStorage.setItem('finance-darkMode', String(newVal));
        if (newVal) {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      }
      return { darkMode: newVal };
    }),

  // Hydration
  _hasHydrated: false,
  _setHasHydrated: (v) => set({ _hasHydrated: v }),
}));
