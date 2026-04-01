'use client';

import { memo } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { Card, CardHeader, CardTitle } from '@/src/components/ui/Card';
import { getMonthLabel } from '@/src/lib/mockData';
import type { MonthlyTrend } from '@/src/lib/types';

interface BalanceTrendChartProps {
  data: MonthlyTrend[];
}

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; name: string; color: string }>; label?: string }) {
  if (!active || !payload) return null;

  return (
    <div className="bg-[var(--color-surface-elevated)] border border-[var(--color-border)] rounded-lg shadow-[var(--shadow-elevated)] p-3 text-xs">
      <p className="font-semibold text-[var(--color-text-primary)] mb-1.5">
        {label ? getMonthLabel(label) : ''}
      </p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center gap-2 py-0.5">
          <div className="w-2 h-2 rounded-full" style={{ background: entry.color }} />
          <span className="text-[var(--color-text-secondary)]">{entry.name}:</span>
          <span className="font-medium text-[var(--color-text-primary)]">
            ₹{entry.value.toLocaleString('en-IN')}
          </span>
        </div>
      ))}
    </div>
  );
}

export const BalanceTrendChart = memo(function BalanceTrendChart({ data }: BalanceTrendChartProps) {
  const chartData = data.map((d) => ({
    ...d,
    label: getMonthLabel(d.month),
  }));

  return (
    <Card className="animate-fade-in stagger-2">
      <CardHeader>
        <CardTitle>Balance Trend</CardTitle>
      </CardHeader>
      <div className="h-[280px] -mx-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
            <defs>
              <linearGradient id="gradientIncome" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--color-success-500)" stopOpacity={0.3} />
                <stop offset="100%" stopColor="var(--color-success-500)" stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="gradientExpenses" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--color-danger-500)" stopOpacity={0.3} />
                <stop offset="100%" stopColor="var(--color-danger-500)" stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="gradientBalance" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--color-primary-500)" stopOpacity={0.3} />
                <stop offset="100%" stopColor="var(--color-primary-500)" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="var(--color-border)"
              vertical={false}
            />
            <XAxis
              dataKey="month"
              tickFormatter={(v) => getMonthLabel(v)}
              tick={{ fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
              tick={{ fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              width={55}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }}
            />
            <Area
              type="monotone"
              dataKey="income"
              name="Income"
              stroke="var(--color-success-500)"
              fill="url(#gradientIncome)"
              strokeWidth={2}
              dot={{ r: 3, fill: 'var(--color-success-500)' }}
              activeDot={{ r: 5 }}
            />
            <Area
              type="monotone"
              dataKey="expenses"
              name="Expenses"
              stroke="var(--color-danger-500)"
              fill="url(#gradientExpenses)"
              strokeWidth={2}
              dot={{ r: 3, fill: 'var(--color-danger-500)' }}
              activeDot={{ r: 5 }}
            />
            <Area
              type="monotone"
              dataKey="balance"
              name="Balance"
              stroke="var(--color-primary-500)"
              fill="url(#gradientBalance)"
              strokeWidth={2}
              dot={{ r: 3, fill: 'var(--color-primary-500)' }}
              activeDot={{ r: 5 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
});
