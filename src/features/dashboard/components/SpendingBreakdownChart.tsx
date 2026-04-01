'use client';

import { memo } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { Card, CardHeader, CardTitle } from '@/src/components/ui/Card';
import type { CategoryBreakdown } from '@/src/lib/types';

interface SpendingBreakdownChartProps {
  data: CategoryBreakdown[];
}

const COLORS = [
  'var(--color-chart-1)',
  'var(--color-chart-2)',
  'var(--color-chart-3)',
  'var(--color-chart-4)',
  'var(--color-chart-5)',
  'var(--color-chart-6)',
  'var(--color-chart-7)',
  'var(--color-chart-8)',
];

function CustomTooltip({ active, payload }: { active?: boolean; payload?: Array<{ payload: { category: string; amount: number; percentage: number } }> }) {
  if (!active || !payload || payload.length === 0) return null;
  const data = payload[0].payload;

  return (
    <div className="bg-[var(--color-surface-elevated)] border border-[var(--color-border)] rounded-lg shadow-[var(--shadow-elevated)] p-3 text-xs">
      <p className="font-semibold text-[var(--color-text-primary)]">{data.category}</p>
      <p className="text-[var(--color-text-secondary)] mt-0.5">
        ₹{data.amount.toLocaleString('en-IN')} ({data.percentage.toFixed(1)}%)
      </p>
    </div>
  );
}

export const SpendingBreakdownChart = memo(function SpendingBreakdownChart({ data }: SpendingBreakdownChartProps) {
  // Only show expense breakdown
  const expenseData = data
    .filter((d) => d.type === 'expense')
    .sort((a, b) => b.amount - a.amount);

  const total = expenseData.reduce((sum, d) => sum + d.amount, 0);

  const chartData = expenseData.map((d) => ({
    ...d,
    percentage: total > 0 ? (d.amount / total) * 100 : 0,
  }));

  return (
    <Card className="animate-fade-in stagger-3">
      <CardHeader>
        <CardTitle>Spending Breakdown</CardTitle>
      </CardHeader>
      <div className="flex flex-col items-center">
        <div className="h-[200px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={3}
                dataKey="amount"
                stroke="none"
              >
                {chartData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-2 w-full">
          {chartData.map((item, index) => (
            <div key={item.category} className="flex items-center gap-2 text-xs">
              <div
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ background: COLORS[index % COLORS.length] }}
              />
              <span className="text-[var(--color-text-secondary)] truncate">{item.category}</span>
              <span className="text-[var(--color-text-muted)] ml-auto">{item.percentage.toFixed(0)}%</span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
});
