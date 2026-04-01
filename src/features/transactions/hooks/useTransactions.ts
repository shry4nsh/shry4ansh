'use client';

import { useMemo } from 'react';
import { useAppStore } from '@/src/store';
import { computeSummaryFromTransactions } from '@/src/lib/mockData';
import type { Transaction, Insight } from '@/src/lib/types';

export function useTransactions() {
  const transactions = useAppStore((s) => s.transactions);
  const filters = useAppStore((s) => s.filters);

  const filteredAndSortedTransactions = useMemo(() => {
    let result = [...transactions];

    // Search filter
    if (filters.search) {
      const query = filters.search.toLowerCase();
      result = result.filter(
        (tx) =>
          tx.description.toLowerCase().includes(query) ||
          tx.category.toLowerCase().includes(query)
      );
    }

    // Type filter
    if (filters.type !== 'all') {
      result = result.filter((tx) => tx.type === filters.type);
    }

    // Category filter
    if (filters.category !== 'all') {
      result = result.filter((tx) => tx.category === filters.category);
    }

    // Month filter
    if (filters.month !== 'all') {
      result = result.filter((tx) => tx.date.startsWith(filters.month));
    }

    // Sorting
    result.sort((a, b) => {
      let cmp = 0;
      if (filters.sortBy === 'date') {
        cmp = a.date.localeCompare(b.date);
      } else {
        cmp = a.amount - b.amount;
      }
      return filters.sortDir === 'asc' ? cmp : -cmp;
    });

    return result;
  }, [transactions, filters]);

  const summary = useMemo(
    () => computeSummaryFromTransactions(transactions),
    [transactions]
  );

  const insights = useMemo(() => {
    const items: Insight[] = [];
    const { monthlyTrend, categoryBreakdown } = summary;

    if (monthlyTrend.length === 0) return items;

    // Sort months to find the latest
    const sortedMonths = [...monthlyTrend].sort((a, b) =>
      b.month.localeCompare(a.month)
    );
    const latestMonth = sortedMonths[0];
    const prevMonth = sortedMonths.length > 1 ? sortedMonths[1] : null;

    // 1. Highest spending category (current month)
    const latestMonthTxns = transactions.filter(
      (tx) => tx.date.startsWith(latestMonth.month) && tx.type === 'expense'
    );
    const catSpend = new Map<string, number>();
    for (const tx of latestMonthTxns) {
      catSpend.set(tx.category, (catSpend.get(tx.category) || 0) + tx.amount);
    }
    let topCat = '';
    let topAmount = 0;
    for (const [cat, amount] of catSpend) {
      if (amount > topAmount) {
        topCat = cat;
        topAmount = amount;
      }
    }
    if (topCat) {
      items.push({
        id: 'top-spending',
        label: 'Top spending category',
        value: `${topCat}`,
        trend: 'up',
        trendValue: `₹${topAmount.toLocaleString('en-IN')}`,
        icon: 'TrendingUp',
      });
    }

    // 2. Month-over-month expense change
    if (prevMonth) {
      const change = latestMonth.expenses - prevMonth.expenses;
      const pct =
        prevMonth.expenses > 0
          ? ((change / prevMonth.expenses) * 100).toFixed(1)
          : '0';
      items.push({
        id: 'expense-change',
        label: 'Expenses vs last month',
        value: `${Math.abs(Number(pct))}%`,
        trend: change > 0 ? 'up' : change < 0 ? 'down' : 'stable',
        trendValue: change > 0 ? 'Increased' : change < 0 ? 'Decreased' : 'No change',
        icon: change > 0 ? 'ArrowUpRight' : 'ArrowDownRight',
      });
    }

    // 3. Savings rate
    if (latestMonth.income > 0) {
      const savingsRate =
        ((latestMonth.income - latestMonth.expenses) / latestMonth.income) * 100;
      items.push({
        id: 'savings-rate',
        label: 'Savings rate',
        value: `${savingsRate.toFixed(1)}%`,
        trend: savingsRate > 20 ? 'up' : savingsRate > 0 ? 'stable' : 'down',
        trendValue:
          savingsRate > 30 ? 'Excellent' : savingsRate > 10 ? 'Good' : 'Low',
        icon: 'PiggyBank',
      });
    }

    // 4. Average transaction size (current month)
    const allLatestTxns = transactions.filter((tx) =>
      tx.date.startsWith(latestMonth.month)
    );
    if (allLatestTxns.length > 0) {
      const avg =
        allLatestTxns.reduce((sum, tx) => sum + tx.amount, 0) /
        allLatestTxns.length;
      items.push({
        id: 'avg-transaction',
        label: 'Avg transaction size',
        value: `₹${Math.round(avg).toLocaleString('en-IN')}`,
        trend: 'stable',
        trendValue: `${allLatestTxns.length} transactions`,
        icon: 'Calculator',
      });
    }

    return items;
  }, [summary, transactions]);

  return {
    transactions,
    filteredAndSortedTransactions,
    totalCount: transactions.length,
    filteredCount: filteredAndSortedTransactions.length,
    summary,
    insights,
  };
}
