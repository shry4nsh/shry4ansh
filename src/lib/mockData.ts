import type { Transaction, Summary, TransactionCategory, TransactionType } from './types';

// ── Mock Transactions (~50 records across 6 months) ─────────────────────────

let nextId = 1;
function txId(): string {
  return `tx-${String(nextId++).padStart(3, '0')}`;
}

export const MOCK_TRANSACTIONS: Transaction[] = [
  // ── October 2025 ──
  { id: txId(), date: '2025-10-01', description: 'Monthly Salary', amount: 85000, type: 'income', category: 'Salary', account: 'Savings', status: 'cleared', currency: 'INR', reference: 'SAL-OCT-01' },
  { id: txId(), date: '2025-10-03', description: 'BigBasket', amount: 3200, type: 'expense', category: 'Food', account: 'Credit Card', status: 'cleared', tags: ['#grocery', '#home'], memo: 'Weekly grocery refill', currency: 'INR' },
  { id: txId(), date: '2025-10-05', description: 'Housing Society', amount: 18000, type: 'expense', category: 'Rent', account: 'Savings', status: 'cleared', reference: 'RENT-OCT', currency: 'INR' },
  { id: txId(), date: '2025-10-08', description: 'Netflix & Spotify', amount: 800, type: 'expense', category: 'Entertainment', account: 'Credit Card', status: 'cleared', tags: ['#subs'], currency: 'INR' },
  { id: txId(), date: '2025-10-12', description: 'Adani Electricity', amount: 2400, type: 'expense', category: 'Utilities', account: 'Savings', status: 'cleared', currency: 'INR' },
  { id: txId(), date: '2025-10-15', description: 'Zerodha / Nifty50 SIP', amount: 10000, type: 'expense', category: 'Investments', account: 'Savings', status: 'cleared', tags: ['#retirement'], currency: 'INR' },
  { id: txId(), date: '2025-10-18', description: 'Barbeque Nation', amount: 2800, type: 'expense', category: 'Food', account: 'Credit Card', status: 'cleared', tags: ['#weekend', '#friends'], memo: 'Birthday dinner', currency: 'INR' },
  { id: txId(), date: '2025-10-22', description: 'Nike Store', amount: 5500, type: 'expense', category: 'Shopping', account: 'Credit Card', status: 'cleared', tags: ['#sports'], currency: 'INR' },
  { id: txId(), date: '2025-10-28', description: 'Freelance UI Project', amount: 15000, type: 'income', category: 'Others', account: 'Savings', status: 'cleared', currency: 'INR' },

  // ── November 2025 ──
  { id: txId(), date: '2025-11-01', description: 'Monthly Salary', amount: 85000, type: 'income', category: 'Salary', account: 'Savings', status: 'cleared', currency: 'INR' },
  { id: txId(), date: '2025-11-02', description: 'DMart', amount: 2900, type: 'expense', category: 'Food', account: 'Credit Card', status: 'cleared', tags: ['#grocery'], currency: 'INR' },
  { id: txId(), date: '2025-11-05', description: 'Housing Society', amount: 18000, type: 'expense', category: 'Rent', account: 'Savings', status: 'cleared', currency: 'INR' },
  { id: txId(), date: '2025-11-10', description: 'PVR Inox', amount: 1200, type: 'expense', category: 'Entertainment', account: 'Credit Card', status: 'cleared', tags: ['#movies'], currency: 'INR' },
  { id: txId(), date: '2025-11-15', description: 'Zerodha / Nifty50 SIP', amount: 10000, type: 'expense', category: 'Investments', account: 'Savings', status: 'cleared', currency: 'INR' },
  { id: txId(), date: '2025-11-18', description: 'Amazon.in - Diwali Deal', amount: 12000, type: 'expense', category: 'Shopping', account: 'Credit Card', status: 'cleared', tags: ['#festive'], memo: 'Gifts for family', currency: 'INR' },
  { id: txId(), date: '2025-11-20', description: 'Annual Diwali Bonus', amount: 25000, type: 'income', category: 'Others', account: 'Savings', status: 'cleared', currency: 'INR' },

  // ── December 2025 ──
  { id: txId(), date: '2025-12-01', description: 'Monthly Salary', amount: 85000, type: 'income', category: 'Salary', account: 'Savings', status: 'cleared', currency: 'INR' },
  { id: txId(), date: '2025-12-05', description: 'Housing Society', amount: 18000, type: 'expense', category: 'Rent', account: 'Savings', status: 'cleared', currency: 'INR' },
  { id: txId(), date: '2025-12-10', description: 'The Beer Cafe', amount: 4500, type: 'expense', category: 'Entertainment', account: 'Credit Card', status: 'cleared', tags: ['#party', '#weekend'], memo: 'Year-end meetup', currency: 'INR' },
  { id: txId(), date: '2025-12-15', description: 'Zerodha / Nifty50 SIP', amount: 10000, type: 'expense', category: 'Investments', account: 'Savings', status: 'cleared', currency: 'INR' },
  { id: txId(), date: '2025-12-18', description: 'H&M Store', amount: 4200, type: 'expense', category: 'Shopping', account: 'Credit Card', status: 'cleared', tags: ['#fashion'], currency: 'INR' },
  { id: txId(), date: '2025-12-25', description: 'Swiggy Gourmet', amount: 3000, type: 'expense', category: 'Food', account: 'Credit Card', status: 'cleared', tags: ['#christmas'], currency: 'INR' },

  // ── January 2026 ──
  { id: txId(), date: '2026-01-01', description: 'Monthly Salary', amount: 90000, type: 'income', category: 'Salary', account: 'Savings', status: 'cleared', currency: 'INR' },
  { id: txId(), date: '2026-01-03', description: 'BigBasket', amount: 3800, type: 'expense', category: 'Food', account: 'Credit Card', status: 'cleared', currency: 'INR' },
  { id: txId(), date: '2026-01-05', description: 'Housing Society', amount: 18000, type: 'expense', category: 'Rent', account: 'Savings', status: 'cleared', currency: 'INR' },
  { id: txId(), date: '2026-01-15', description: 'Zerodha / Nifty50 SIP', amount: 10000, type: 'expense', category: 'Investments', account: 'Savings', status: 'cleared', currency: 'INR' },
  { id: txId(), date: '2026-01-25', description: 'Freelance Project', amount: 20000, type: 'income', category: 'Others', account: 'Savings', status: 'cleared', currency: 'INR' },

  // ── February 2026 ──
  { id: txId(), date: '2026-02-01', description: 'Monthly Salary', amount: 90000, type: 'income', category: 'Salary', account: 'Savings', status: 'cleared', currency: 'INR' },
  { id: txId(), date: '2026-02-03', description: 'Swiggy', amount: 4200, type: 'expense', category: 'Food', account: 'Credit Card', status: 'cleared', tags: ['#food'], currency: 'INR' },
  { id: txId(), date: '2026-02-05', description: 'Housing Society', amount: 18000, type: 'expense', category: 'Rent', account: 'Savings', status: 'cleared', currency: 'INR' },
  { id: txId(), date: '2026-02-15', description: 'Zerodha / Nifty50 SIP', amount: 10000, type: 'expense', category: 'Investments', account: 'Savings', status: 'cleared', currency: 'INR' },
  { id: txId(), date: '2026-02-18', description: 'Amazon - Electronics', amount: 45000, type: 'expense', category: 'Shopping', account: 'Credit Card', status: 'cleared', memo: 'Bought new tablet', currency: 'INR' },

  // ── March 2026 ──
  { id: txId(), date: '2026-03-01', description: 'Monthly Salary', amount: 90000, type: 'income', category: 'Salary', account: 'Savings', status: 'cleared', currency: 'INR' },
  { id: txId(), date: '2026-03-05', description: 'Housing Society', amount: 18000, type: 'expense', category: 'Rent', account: 'Savings', status: 'cleared', currency: 'INR' },
  { id: txId(), date: '2026-03-10', description: 'Tata Power', amount: 2800, type: 'expense', category: 'Utilities', account: 'Savings', status: 'cleared', currency: 'INR' },
  { id: txId(), date: '2026-03-15', description: 'Zerodha / Nifty50 SIP', amount: 15000, type: 'expense', category: 'Investments', account: 'Savings', status: 'cleared', currency: 'INR' },
  { id: txId(), date: '2026-03-22', description: 'Income Tax Refund', amount: 12000, type: 'income', category: 'Others', account: 'Savings', status: 'cleared', currency: 'INR' },
  { id: txId(), date: '2026-03-28', description: 'Tata AIG Insurance', amount: 8000, type: 'expense', category: 'Others', account: 'Savings', status: 'cleared', tags: ['#fixed'], currency: 'INR' },

  // ── Current / Pending Items (April 2026) ──
  { id: txId(), date: '2026-04-01', description: 'Monthly Salary', amount: 90000, type: 'income', category: 'Salary', account: 'Savings', status: 'pending', currency: 'INR' },
  { id: txId(), date: '2026-04-02', description: 'Uber Trip', amount: 450, type: 'expense', category: 'Others', account: 'Credit Card', status: 'pending', tags: ['#travel'], currency: 'INR' },
  { id: txId(), date: '2026-04-02', description: 'Starbucks Coffee', amount: 550, type: 'expense', category: 'Food', account: 'Credit Card', status: 'pending', tags: ['#treat'], crypto: 'no' },
];

// ── Summary Computation ─────────────────────────────────────────────────────

export function computeSummaryFromTransactions(transactions: Transaction[]): Summary {
  // 1. Sort items chronologically for running balance
  const chronological = [...transactions].sort((a, b) => {
    const dateCompare = a.date.localeCompare(b.date);
    if (dateCompare !== 0) return dateCompare;
    return a.id.localeCompare(b.id);
  });

  let running = 0;
  let totalIncome = 0;
  let totalExpenses = 0;
  let availableBalance = 0;

  const monthMap = new Map<string, { income: number; expenses: number }>();
  const categoryMap = new Map<string, { category: TransactionCategory; amount: number; type: TransactionType }>();
  let largestExpense: Transaction | undefined;

  for (const tx of chronological) {
    const val = tx.type === 'income' ? tx.amount : -tx.amount;
    running += val;
    tx.runningBalance = running;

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
    .map(c => ({
      category: c.category,
      amount: c.amount,
      percentage: totalExpenses > 0 ? (c.amount / totalExpenses) * 100 : 0
    }));

  const categoryBreakdown = allCategories.map(c => ({
    ...c,
    percentage: totalExpenses > 0 ? (c.amount / totalExpenses) * 100 : 0
  }));

  // Daily average (last 30 days of data)
  const days = new Set(transactions.map(t => t.date)).size;
  const dailyAverage = totalExpenses / (days || 1);

  return {
    totalBalance: running,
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
