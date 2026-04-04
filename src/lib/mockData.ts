import type { Transaction, Summary, TransactionCategory, TransactionType } from './types';
import transactionsRaw from './transactions.json';
export const MOCK_TRANSACTIONS = transactionsRaw as Transaction[];

// ── Summary Computation ─────────────────────────────────────────────────────

export function computeSummaryFromTransactions(transactions: Transaction[]): Summary {
  // 1. Sort items chronologically for running balance
  const chronological = [...transactions].sort((a, b) => {
    const dateCompare = a.date.localeCompare(b.date);
    if (dateCompare !== 0) return dateCompare;
    return a.id.localeCompare(b.id);
  });

  let totalIncome = 0;
  let totalExpenses = 0;
  let availableBalance = 50000; // Starting base from gen.js

  const monthMap = new Map<string, { income: number; expenses: number }>();
  const categoryMap = new Map<string, { category: TransactionCategory; amount: number; type: TransactionType }>();
  let largestExpense: Transaction | undefined;

  for (const tx of chronological) {
    if (tx.type === 'income') {
      totalIncome += tx.amount;
      if (tx.status !== 'failed') availableBalance += tx.amount;
    } else {
      totalExpenses += tx.amount;
      if (tx.status === 'cleared' || tx.status === 'pending') {
        availableBalance -= tx.amount;
      }

      if (!largestExpense || tx.amount > largestExpense.amount) {
        largestExpense = tx;
      }
    }

    // Monthly aggregation
    const month = tx.date.slice(0, 7);
    const existing = monthMap.get(month) || { income: 0, expenses: 0 };
    if (tx.type === 'income') existing.income += tx.amount;
    else existing.expenses += tx.amount;
    monthMap.set(month, existing);

    // Category aggregation (expenses only for insights)
    if (tx.type === 'expense') {
      const catKey = tx.category;
      const catExisting = categoryMap.get(catKey) || { category: tx.category, amount: 0, type: tx.type };
      catExisting.amount += tx.amount;
      categoryMap.set(catKey, catExisting);
    }
  }

  // The running balance is now pre-calculated in transactions.json
  // so we don't need to re-calculate it or mutate the objects here.
  // We use the last item's runningBalance if we want a total, but
  // 'running' (total balance) is already accumulated in our loop correctly.
  
  // Actually, we need 'running' for totalBalance which is returned.
  // Let's just calculate the total balance manually without mutation.
  const totalBalance = chronological.reduce((acc, tx) => 
    acc + (tx.type === 'income' ? tx.amount : -tx.amount), 50000); // 50000 is our base


  const monthlyTrend = Array.from(monthMap.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, data]) => ({
      month,
      income: data.income,
      expenses: data.expenses,
      balance: data.income - data.expenses,
    }));

  const allCategories = Array.from(categoryMap.values());
  const topCategories = allCategories
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 3)
    .map((c) => ({
      category: c.category,
      amount: c.amount,
      percentage: totalExpenses > 0 ? (c.amount / totalExpenses) * 100 : 0,
    }));

  const categoryBreakdown = allCategories.map((c) => ({
    ...c,
    percentage: totalExpenses > 0 ? (c.amount / totalExpenses) * 100 : 0,
  }));

  // Daily average (last 30 days of data)
  const days = new Set(transactions.map((t) => t.date)).size;
  const dailyAverage = totalExpenses / (days || 1);

  return {
    totalBalance,
    availableBalance,
    totalIncome,
    totalExpenses,
    monthlyTrend,
    categoryBreakdown,
    topCategories,
    largestExpense,
    dailyAverage,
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

export function formatDateTime(dateStr: string): { date: string; time: string } {
  const date = new Date(dateStr + 'T00:00:00');
  return {
    date: new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).format(date),
    time: new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }).format(date),
  };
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
