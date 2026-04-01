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
    <div className="space-y-6 max-w-[1400px] mx-auto">
      {/* Live Stream Control (Admin only) */}
      {isAdmin && (
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-[var(--color-text-muted)]">
              Simulate real-time WebSocket data stream with RAF-batched state updates
            </p>
          </div>
          <LiveStreamControl />
        </div>
      )}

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
