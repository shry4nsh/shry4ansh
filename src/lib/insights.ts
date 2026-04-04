import type { Transaction, InsightsConfig, TransactionCategory } from './types';

/**
 * getHighestSpendingCategory
 * Finds the category with the highest total expense for a given period.
 */
export function getHighestSpendingCategory(transactions: Transaction[]) {
  const expenses = transactions.filter((t) => t.type === 'expense');
  if (expenses.length === 0) return null;

  const categoryMap = new Map<TransactionCategory, number>();
  let totalExpense = 0;

  expenses.forEach((tx) => {
    const current = categoryMap.get(tx.category) || 0;
    categoryMap.set(tx.category, current + tx.amount);
    totalExpense += tx.amount;
  });

  let topCategory: TransactionCategory = expenses[0].category;
  let maxAmount = 0;

  categoryMap.forEach((amount, cat) => {
    if (amount > maxAmount) {
      maxAmount = amount;
      topCategory = cat;
    }
  });

  return {
    category: topCategory,
    amount: maxAmount,
    percentage: (maxAmount / totalExpense) * 100,
  };
}

/**
 * getMonthlyComparison
 * Compares the latest complete month to the previous month.
 */
export function getMonthlyComparison(transactions: Transaction[]) {
  const expenses = transactions.filter((t) => t.type === 'expense');
  const months = Array.from(new Set(expenses.map((t) => t.date.slice(0, 7)))).sort();

  if (months.length < 2) return null;

  const currentMonth = months[months.length - 1];
  const prevMonth = months[months.length - 2];

  const currentTotal = expenses
    .filter((t) => t.date.startsWith(currentMonth))
    .reduce((sum, t) => sum + t.amount, 0);

  const prevTotal = expenses
    .filter((t) => t.date.startsWith(prevMonth))
    .reduce((sum, t) => sum + t.amount, 0);

  const deltaAmount = currentTotal - prevTotal;
  const deltaPercent = prevTotal > 0 ? (deltaAmount / prevTotal) * 100 : 0;

  return {
    currentMonthLabel: currentMonth,
    prevMonthLabel: prevMonth,
    currentExpenses: currentTotal,
    prevExpenses: prevTotal,
    deltaAmount,
    deltaPercent,
    direction: deltaAmount > 0 ? 'up' : deltaAmount < 0 ? 'down' : 'flat' as const,
  };
}

/**
 * getSavingsRate
 * incomeTotal, expenseTotal, savingsRate for latest month
 */
export function getSavingsRate(transactions: Transaction[]) {
  const months = Array.from(new Set(transactions.map((t) => t.date.slice(0, 7)))).sort();
  if (months.length === 0) return null;

  const latestMonth = months[months.length - 1];
  const monthlyTxs = transactions.filter((t) => t.date.startsWith(latestMonth));

  const incomeTotal = monthlyTxs
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const expenseTotal = monthlyTxs
    .filter((t) => t.type === 'expense' && t.status !== 'failed')
    .reduce((sum, t) => sum + t.amount, 0);

  const savings = incomeTotal - expenseTotal;
  const savingsRate = incomeTotal > 0 ? (savings / incomeTotal) * 100 : 0;

  return {
    month: latestMonth,
    incomeTotal,
    expenseTotal,
    savings,
    savingsRate: Math.max(0, savingsRate),
  };
}

/**
 * getLargestExpense
 * returns the single largest expense
 */
export function getLargestExpense(transactions: Transaction[]) {
  const expenses = transactions.filter((t) => t.type === 'expense');
  if (expenses.length === 0) return null;

  return expenses.reduce((max, curr) => (curr.amount > max.amount ? curr : max), expenses[0]);
}
