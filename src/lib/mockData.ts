import type { Transaction, Summary, TransactionCategory, TransactionType } from './types';

// ── Mock Transactions (~50 records across 6 months) ─────────────────────────

let nextId = 1;
function txId(): string {
  return `tx-${String(nextId++).padStart(3, '0')}`;
}

export const MOCK_TRANSACTIONS: Transaction[] = [
  // ── October 2025 ──
  { id: txId(), date: '2025-10-01', description: 'Monthly Salary', amount: 85000, type: 'income', category: 'Salary', account: 'Savings' },
  { id: txId(), date: '2025-10-03', description: 'Grocery shopping at BigBasket', amount: 3200, type: 'expense', category: 'Food', account: 'Credit Card' },
  { id: txId(), date: '2025-10-05', description: 'House Rent', amount: 18000, type: 'expense', category: 'Rent', account: 'Savings' },
  { id: txId(), date: '2025-10-08', description: 'Netflix & Spotify subscriptions', amount: 800, type: 'expense', category: 'Entertainment' },
  { id: txId(), date: '2025-10-12', description: 'Electricity bill', amount: 2400, type: 'expense', category: 'Utilities' },
  { id: txId(), date: '2025-10-15', description: 'Mutual fund SIP', amount: 10000, type: 'expense', category: 'Investments', account: 'Savings' },
  { id: txId(), date: '2025-10-18', description: 'Dining out at Barbeque Nation', amount: 2800, type: 'expense', category: 'Food' },
  { id: txId(), date: '2025-10-22', description: 'New shoes from Nike', amount: 5500, type: 'expense', category: 'Shopping', account: 'Credit Card' },
  { id: txId(), date: '2025-10-28', description: 'Freelance project payment', amount: 15000, type: 'income', category: 'Others' },

  // ── November 2025 ──
  { id: txId(), date: '2025-11-01', description: 'Monthly Salary', amount: 85000, type: 'income', category: 'Salary', account: 'Savings' },
  { id: txId(), date: '2025-11-02', description: 'Grocery shopping at DMart', amount: 2900, type: 'expense', category: 'Food', account: 'Credit Card' },
  { id: txId(), date: '2025-11-05', description: 'House Rent', amount: 18000, type: 'expense', category: 'Rent', account: 'Savings' },
  { id: txId(), date: '2025-11-07', description: 'Internet bill (Airtel)', amount: 1100, type: 'expense', category: 'Utilities' },
  { id: txId(), date: '2025-11-10', description: 'Movie tickets – PVR', amount: 1200, type: 'expense', category: 'Entertainment' },
  { id: txId(), date: '2025-11-15', description: 'Mutual fund SIP', amount: 10000, type: 'expense', category: 'Investments', account: 'Savings' },
  { id: txId(), date: '2025-11-18', description: 'Diwali shopping', amount: 12000, type: 'expense', category: 'Shopping', account: 'Credit Card' },
  { id: txId(), date: '2025-11-20', description: 'Diwali bonus', amount: 25000, type: 'income', category: 'Others', account: 'Savings' },
  { id: txId(), date: '2025-11-25', description: 'Electricity bill', amount: 2600, type: 'expense', category: 'Utilities' },

  // ── December 2025 ──
  { id: txId(), date: '2025-12-01', description: 'Monthly Salary', amount: 85000, type: 'income', category: 'Salary', account: 'Savings' },
  { id: txId(), date: '2025-12-03', description: 'Grocery shopping at Reliance Fresh', amount: 3500, type: 'expense', category: 'Food' },
  { id: txId(), date: '2025-12-05', description: 'House Rent', amount: 18000, type: 'expense', category: 'Rent', account: 'Savings' },
  { id: txId(), date: '2025-12-10', description: 'Year-end party dinner', amount: 4500, type: 'expense', category: 'Entertainment' },
  { id: txId(), date: '2025-12-12', description: 'Gas bill', amount: 900, type: 'expense', category: 'Utilities' },
  { id: txId(), date: '2025-12-15', description: 'Mutual fund SIP', amount: 10000, type: 'expense', category: 'Investments', account: 'Savings' },
  { id: txId(), date: '2025-12-18', description: 'Winter jacket from H&M', amount: 4200, type: 'expense', category: 'Shopping', account: 'Credit Card' },
  { id: txId(), date: '2025-12-20', description: 'Dividend from stocks', amount: 8000, type: 'income', category: 'Investments' },
  { id: txId(), date: '2025-12-28', description: 'New Year party supplies', amount: 3000, type: 'expense', category: 'Others' },

  // ── January 2026 ──
  { id: txId(), date: '2026-01-01', description: 'Monthly Salary', amount: 90000, type: 'income', category: 'Salary', account: 'Savings' },
  { id: txId(), date: '2026-01-03', description: 'Grocery shopping at BigBasket', amount: 3800, type: 'expense', category: 'Food', account: 'Credit Card' },
  { id: txId(), date: '2026-01-05', description: 'House Rent', amount: 18000, type: 'expense', category: 'Rent', account: 'Savings' },
  { id: txId(), date: '2026-01-08', description: 'Gym membership renewal', amount: 6000, type: 'expense', category: 'Others' },
  { id: txId(), date: '2026-01-12', description: 'Electricity bill', amount: 2200, type: 'expense', category: 'Utilities' },
  { id: txId(), date: '2026-01-15', description: 'Mutual fund SIP', amount: 10000, type: 'expense', category: 'Investments', account: 'Savings' },
  { id: txId(), date: '2026-01-20', description: 'Udemy course purchase', amount: 500, type: 'expense', category: 'Others' },
  { id: txId(), date: '2026-01-25', description: 'Freelance UI/UX project', amount: 20000, type: 'income', category: 'Others' },

  // ── February 2026 ──
  { id: txId(), date: '2026-02-01', description: 'Monthly Salary', amount: 90000, type: 'income', category: 'Salary', account: 'Savings' },
  { id: txId(), date: '2026-02-03', description: 'Swiggy food orders', amount: 4200, type: 'expense', category: 'Food' },
  { id: txId(), date: '2026-02-05', description: 'House Rent', amount: 18000, type: 'expense', category: 'Rent', account: 'Savings' },
  { id: txId(), date: '2026-02-08', description: 'Valentine dinner', amount: 3500, type: 'expense', category: 'Entertainment' },
  { id: txId(), date: '2026-02-10', description: 'Mobile phone bill', amount: 700, type: 'expense', category: 'Utilities' },
  { id: txId(), date: '2026-02-15', description: 'Mutual fund SIP', amount: 10000, type: 'expense', category: 'Investments', account: 'Savings' },
  { id: txId(), date: '2026-02-18', description: 'Amazon shopping – headphones', amount: 3200, type: 'expense', category: 'Shopping', account: 'Credit Card' },
  { id: txId(), date: '2026-02-22', description: 'Interest income from FD', amount: 5500, type: 'income', category: 'Investments' },

  // ── March 2026 ──
  { id: txId(), date: '2026-03-01', description: 'Monthly Salary', amount: 90000, type: 'income', category: 'Salary', account: 'Savings' },
  { id: txId(), date: '2026-03-04', description: 'Grocery shopping at Nature\'s Basket', amount: 4500, type: 'expense', category: 'Food' },
  { id: txId(), date: '2026-03-05', description: 'House Rent', amount: 18000, type: 'expense', category: 'Rent', account: 'Savings' },
  { id: txId(), date: '2026-03-08', description: 'Holi party expenses', amount: 2000, type: 'expense', category: 'Entertainment' },
  { id: txId(), date: '2026-03-10', description: 'Electricity bill', amount: 2800, type: 'expense', category: 'Utilities' },
  { id: txId(), date: '2026-03-15', description: 'Mutual fund SIP', amount: 15000, type: 'expense', category: 'Investments', account: 'Savings' },
  { id: txId(), date: '2026-03-18', description: 'Flipkart – laptop stand & accessories', amount: 2500, type: 'expense', category: 'Shopping', account: 'Credit Card' },
  { id: txId(), date: '2026-03-22', description: 'Tax refund received', amount: 12000, type: 'income', category: 'Others' },
  { id: txId(), date: '2026-03-25', description: 'Dinner at ITC hotel', amount: 5200, type: 'expense', category: 'Food' },
  { id: txId(), date: '2026-03-28', description: 'Insurance premium', amount: 8000, type: 'expense', category: 'Others' },
];

// ── Summary Computation ─────────────────────────────────────────────────────

export function computeSummaryFromTransactions(transactions: Transaction[]): Summary {
  let totalIncome = 0;
  let totalExpenses = 0;

  const monthMap = new Map<string, { income: number; expenses: number }>();
  const categoryMap = new Map<string, { category: TransactionCategory; amount: number; type: TransactionType }>();

  for (const tx of transactions) {
    if (tx.type === 'income') {
      totalIncome += tx.amount;
    } else {
      totalExpenses += tx.amount;
    }

    // Monthly aggregation
    const month = tx.date.slice(0, 7); // '2026-03'
    const existing = monthMap.get(month) || { income: 0, expenses: 0 };
    if (tx.type === 'income') {
      existing.income += tx.amount;
    } else {
      existing.expenses += tx.amount;
    }
    monthMap.set(month, existing);

    // Category aggregation
    const catKey = `${tx.category}-${tx.type}`;
    const catExisting = categoryMap.get(catKey) || { category: tx.category, amount: 0, type: tx.type };
    catExisting.amount += tx.amount;
    categoryMap.set(catKey, catExisting);
  }

  const monthlyTrend = Array.from(monthMap.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, data]) => ({
      month,
      income: data.income,
      expenses: data.expenses,
      balance: data.income - data.expenses,
    }));

  const categoryBreakdown = Array.from(categoryMap.values());

  return {
    totalBalance: totalIncome - totalExpenses,
    totalIncome,
    totalExpenses,
    monthlyTrend,
    categoryBreakdown,
  };
}

// ── Formatting Helpers ──────────────────────────────────────────────────────

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00');
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export function getMonthLabel(monthStr: string): string {
  const [year, month] = monthStr.split('-');
  const date = new Date(Number(year), Number(month) - 1, 1);
  return new Intl.DateTimeFormat('en-IN', { month: 'short', year: 'numeric' }).format(date);
}

export function getAvailableMonths(transactions: Transaction[]): string[] {
  const months = new Set<string>();
  for (const tx of transactions) {
    months.add(tx.date.slice(0, 7));
  }
  return Array.from(months).sort();
}
