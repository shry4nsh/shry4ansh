'use client';

import { memo } from 'react';
import {
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  PiggyBank,
  Calculator,
  Minus,
  Lightbulb,
} from 'lucide-react';
import { Card, CardHeader, CardTitle } from '@/src/components/ui/Card';
import type { Insight } from '@/src/lib/types';

interface InsightsPanelProps {
  insights: Insight[];
}

const iconMap: Record<string, React.ElementType> = {
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  PiggyBank,
  Calculator,
  Minus,
};

const trendColors: Record<string, string> = {
  up: 'text-[var(--color-danger-600)] dark:text-[var(--color-danger-500)]',
  down: 'text-[var(--color-success-600)] dark:text-[var(--color-success-500)]',
  stable: 'text-[var(--color-text-muted)]',
};

const trendBg: Record<string, string> = {
  up: 'bg-[var(--color-danger-50)] dark:bg-[var(--color-danger-500)]/10',
  down: 'bg-[var(--color-success-50)] dark:bg-[var(--color-success-500)]/10',
  stable: 'bg-slate-100 dark:bg-slate-800',
};

export const InsightsPanel = memo(function InsightsPanel({ insights }: InsightsPanelProps) {
  if (insights.length === 0) {
    return (
      <Card className="animate-fade-in stagger-4">
        <CardHeader>
          <CardTitle>Insights</CardTitle>
        </CardHeader>
        <div className="text-center py-6">
          <Lightbulb size={32} className="mx-auto mb-2 text-[var(--color-text-muted)]" />
          <p className="text-sm text-[var(--color-text-secondary)]">
            Not enough history yet to compute insights.
          </p>
          <p className="text-xs text-[var(--color-text-muted)] mt-1">
            Add more transactions to unlock insights.
          </p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="animate-fade-in stagger-4">
      <CardHeader>
        <CardTitle>Insights</CardTitle>
        <Lightbulb size={16} className="text-[var(--color-warning-500)]" />
      </CardHeader>
      <div className="space-y-3">
        {insights.map((insight) => {
          const Icon = iconMap[insight.icon] || TrendingUp;
          const trend = insight.trend || 'stable';

          // For top-spending and savings-rate, flip the color logic
          const colorClass = insight.id === 'top-spending'
            ? trendColors['up']
            : insight.id === 'savings-rate'
              ? (insight.trend === 'up' ? 'text-[var(--color-success-600)] dark:text-[var(--color-success-500)]' : trendColors[trend])
              : insight.id === 'expense-change'
                ? trendColors[trend]
                : trendColors['stable'];

          const bgClass = insight.id === 'top-spending'
            ? trendBg['up']
            : insight.id === 'savings-rate'
              ? (insight.trend === 'up' ? 'bg-[var(--color-success-50)] dark:bg-[var(--color-success-500)]/10' : trendBg[trend])
              : insight.id === 'expense-change'
                ? trendBg[trend]
                : trendBg['stable'];

          return (
            <div
              key={insight.id}
              className="flex items-center gap-3 p-3 rounded-lg bg-[var(--color-surface-secondary)] transition-colors hover:bg-[var(--color-border-subtle)]"
            >
              <div className={`p-2 rounded-lg ${bgClass}`}>
                <Icon size={16} className={colorClass} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-[var(--color-text-muted)]">{insight.label}</p>
                <p className="text-sm font-semibold text-[var(--color-text-primary)]">
                  {insight.value}
                </p>
              </div>
              {insight.trendValue && (
                <span className={`text-[10px] font-medium ${colorClass}`}>
                  {insight.trendValue}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </Card>
  );
});
