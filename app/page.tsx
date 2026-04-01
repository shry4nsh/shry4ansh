'use client';

import { SummaryCards } from '@/src/features/dashboard/components/SummaryCards';
import { BalanceTrendChart } from '@/src/features/dashboard/components/BalanceTrendChart';
import { SpendingBreakdownChart } from '@/src/features/dashboard/components/SpendingBreakdownChart';
import { InsightsPanel } from '@/src/features/dashboard/components/InsightsPanel';
import { RecentTransactions } from '@/src/features/dashboard/components/RecentTransactions';
import { useTransactions } from '@/src/features/transactions/hooks/useTransactions';

export default function DashboardPage() {
  const { transactions, summary, insights } = useTransactions();

  return (
    <div className="space-y-6 max-w-[1400px] mx-auto">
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
