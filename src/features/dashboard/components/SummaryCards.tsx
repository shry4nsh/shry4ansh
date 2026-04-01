'use client';

import { memo } from 'react';
import { TrendingUp, TrendingDown, Wallet, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { Card } from '@/src/components/ui/Card';
import { Badge } from '@/src/components/ui/Badge';
import { formatCurrency } from '@/src/lib/mockData';
import type { Summary } from '@/src/lib/types';

interface SummaryCardsProps {
  summary: Summary;
}

export const SummaryCards = memo(function SummaryCards({ summary }: SummaryCardsProps) {
  const { totalBalance, totalIncome, totalExpenses, monthlyTrend } = summary;

  // Compute month-over-month deltas
  const sorted = [...monthlyTrend].sort((a, b) => b.month.localeCompare(a.month));
  const latest = sorted[0];
  const prev = sorted.length > 1 ? sorted[1] : null;

  const incomeDelta = prev && prev.income > 0
    ? (((latest.income - prev.income) / prev.income) * 100).toFixed(1)
    : null;
  const expenseDelta = prev && prev.expenses > 0
    ? (((latest.expenses - prev.expenses) / prev.expenses) * 100).toFixed(1)
    : null;

  const cards = [
    {
      label: 'Total Balance',
      value: totalBalance,
      icon: Wallet,
      gradient: 'from-[var(--color-primary-500)] to-[var(--color-primary-700)]',
      delta: null,
      deltaPositive: true,
    },
    {
      label: 'Total Income',
      value: totalIncome,
      icon: TrendingUp,
      gradient: 'from-[var(--color-success-500)] to-[var(--color-success-700)]',
      delta: incomeDelta,
      deltaPositive: incomeDelta ? Number(incomeDelta) >= 0 : true,
    },
    {
      label: 'Total Expenses',
      value: totalExpenses,
      icon: TrendingDown,
      gradient: 'from-[var(--color-danger-500)] to-[var(--color-danger-700)]',
      delta: expenseDelta,
      deltaPositive: expenseDelta ? Number(expenseDelta) <= 0 : true,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {cards.map((card, index) => (
        <Card
          key={card.label}
          interactive
          className={`animate-fade-in stagger-${index + 1} relative overflow-hidden`}
        >
          {/* Background decoration */}
          <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${card.gradient} opacity-[0.06] rounded-full -translate-y-6 translate-x-6`} />

          <div className="flex items-start justify-between relative z-10">
            <div>
              <p className="text-xs font-medium text-[var(--color-text-muted)] uppercase tracking-wider mb-1">
                {card.label}
              </p>
              <p className="text-2xl font-bold text-[var(--color-text-primary)] tracking-tight">
                {formatCurrency(card.value)}
              </p>
              {card.delta !== null && (
                <div className="flex items-center gap-1 mt-2">
                  <Badge variant={card.deltaPositive ? 'success' : 'danger'}>
                    {Number(card.delta) >= 0 ? (
                      <ArrowUpRight size={12} />
                    ) : (
                      <ArrowDownRight size={12} />
                    )}
                    {Math.abs(Number(card.delta))}%
                  </Badge>
                  <span className="text-[10px] text-[var(--color-text-muted)]">vs last month</span>
                </div>
              )}
            </div>
            <div className={`p-2.5 rounded-xl bg-gradient-to-br ${card.gradient} shadow-sm`}>
              <card.icon size={20} className="text-white" />
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
});
