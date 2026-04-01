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
      delta: null,
      deltaPositive: true,
    },
    {
      label: 'Total Income',
      value: totalIncome,
      icon: TrendingUp,
      delta: incomeDelta,
      deltaPositive: incomeDelta ? Number(incomeDelta) >= 0 : true,
    },
    {
      label: 'Total Expenses',
      value: totalExpenses,
      icon: TrendingDown,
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
          className={`animate-fade-in stagger-${index + 1}`}
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[13px] font-medium text-[var(--color-text-muted)] uppercase tracking-wider mb-1.5">
                {card.label}
              </p>
              <p className="text-2xl font-semibold text-[var(--color-text-primary)] tracking-tight tabular-nums">
                {formatCurrency(card.value)}
              </p>
              {card.label === 'Total Balance' && (
                <div className="flex items-center gap-1.5 mt-1">
                   <p className="text-[13px] text-[var(--color-text-muted)]">
                    Available: <span className="text-[var(--color-text-secondary)]">{formatCurrency(summary.availableBalance)}</span>
                  </p>
                </div>
              )}
              {card.delta !== null && (
                <div className="flex items-center gap-1.5 mt-2">
                  <Badge variant={card.deltaPositive ? 'success' : 'danger'}>
                    {Number(card.delta) >= 0 ? (
                      <ArrowUpRight size={10} />
                    ) : (
                      <ArrowDownRight size={10} />
                    )}
                    {Math.abs(Number(card.delta))}%
                  </Badge>
                  <span className="text-[12px] text-[var(--color-text-muted)]">vs last month</span>
                </div>
              )}
            </div>
            <div className="p-2 rounded-md bg-[var(--color-surface-secondary)]">
              <card.icon size={18} className="text-[var(--color-text-muted)]" />
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
});
