'use client';

import { SummaryCards } from '@/src/features/dashboard/components/SummaryCards';
import { BalanceTrendChart } from '@/src/features/dashboard/components/BalanceTrendChart';
import { SpendingBreakdownChart } from '@/src/features/dashboard/components/SpendingBreakdownChart';
import { InsightsPanel } from '@/src/features/dashboard/components/InsightsPanel';
import { RecentTransactions } from '@/src/features/dashboard/components/RecentTransactions';
import { LiveStreamControl } from '@/src/features/dashboard/components/LiveStreamControl';
import { useTransactions } from '@/src/features/transactions/hooks/useTransactions';
import { useAppStore } from '@/src/store';
import { canEditTransactions } from '@/src/lib/rbac';

export default function DashboardPage() {
  const { transactions, summary, insights } = useTransactions();
  const role = useAppStore((s) => s.role);
  const isAdmin = canEditTransactions(role);

  return (
    <div className="space-y-6 max-w-[1800px] mx-auto">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--color-text-primary)]">
            Financial Overview
          </h1>
          <p className="text-sm text-[var(--color-text-muted)] mt-1">
            {new Date().toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        </div>
        {isAdmin && <LiveStreamControl />}
      </div>

      {/* Summary Cards */}
      <SummaryCards summary={summary} />

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <BalanceTrendChart data={summary.monthlyTrend} />
        </div>
        <div>
          <SpendingBreakdownChart data={summary.categoryBreakdown} />
        </div>
      </div>

      {/* Insights + Recent Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RecentTransactions transactions={transactions} />
        </div>
        <div>
          <InsightsPanel insights={insights} />
        </div>
      </div>
    </div>
  );
}
