export type Role = 'viewer' | 'admin';

export type TransactionType = 'income' | 'expense';

export type TransactionCategory =
  | 'Salary'
  | 'Investments'
  | 'Food'
  | 'Shopping'
  | 'Rent'
  | 'Utilities'
  | 'Entertainment'
  | 'Others';

export const TRANSACTION_CATEGORIES: TransactionCategory[] = [
  'Salary',
  'Investments',
  'Food',
  'Shopping',
  'Rent',
  'Utilities',
  'Entertainment',
  'Others',
];

export interface Transaction {
  id: string;
  date: string;        // ISO date string e.g. '2026-03-28'
  description: string;
  amount: number;      // positive value; sign inferred from type
  type: TransactionType;
  category: TransactionCategory;
  account?: string;    // e.g. 'Savings', 'Credit Card'
}

export interface MonthlyTrend {
  month: string;       // '2026-01'
  income: number;
  expenses: number;
  balance: number;
}

export interface CategoryBreakdown {
  category: TransactionCategory;
  amount: number;
  type: TransactionType;
}

export interface Summary {
  totalBalance: number;
  totalIncome: number;
  totalExpenses: number;
  monthlyTrend: MonthlyTrend[];
  categoryBreakdown: CategoryBreakdown[];
}

export interface FilterState {
  search: string;
  type: TransactionType | 'all';
  category: TransactionCategory | 'all';
  month: string; // 'all' or '2026-01'
  sortBy: 'date' | 'amount';
  sortDir: 'asc' | 'desc';
}

export interface Insight {
  id: string;
  label: string;
  value: string;
  trend?: 'up' | 'down' | 'stable';
  trendValue?: string;
  icon: string; // lucide icon name
}
