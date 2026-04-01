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

    // Account filter
    if (filters.account !== 'all') {
      result = result.filter((tx) => tx.account === filters.account);
    }

    // Status filter
    if (filters.status !== 'all') {
      result = result.filter((tx) => tx.status === filters.status);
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

    // 1. Top 3 Spending Categories
    if (summary.topCategories.length > 0) {
      items.push({
        id: 'top-categories',
        label: 'Top spending categories',
        value: summary.topCategories.map(c => c.category).join(', '),
        trend: 'up',
        trendValue: `${summary.topCategories[0].percentage.toFixed(0)}% lead`,
        icon: 'TrendingUp',
      });
    }

    // 2. Largest Single Expense
    if (summary.largestExpense) {
      items.push({
        id: 'largest-expense',
        label: 'Largest expense this month',
        value: summary.largestExpense.description,
        trend: 'up',
        trendValue: `₹${summary.largestExpense.amount.toLocaleString('en-IN')}`,
        icon: 'TrendingUp',
      });
    }

    // 3. Daily Average Spend
    items.push({
      id: 'daily-average',
      label: 'Avg daily spend',
      value: `₹${Math.round(summary.dailyAverage).toLocaleString('en-IN')}`,
      trend: 'stable',
      trendValue: 'All time',
      icon: 'Calculator',
    });

    // 4. Savings rate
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
