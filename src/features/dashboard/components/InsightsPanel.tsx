'use client';

import { useMemo, useState } from 'react';
import { Settings2, Zap, ArrowUpRight, Percent, ShoppingBag, Wallet } from 'lucide-react';
import { useAppStore } from '@/src/store';
import { formatCurrency } from '@/src/lib/mockData';
import { 
  getHighestSpendingCategory, 
  getMonthlyComparison, 
  getSavingsRate, 
  getLargestExpense 
} from '@/src/lib/insights';
import { InsightCard } from './InsightCard';
import { InsightsConfigForm } from './InsightsConfigForm';

/**
 * InsightsPanel
 * Main dashboard component that derives financial observations
 * and displays them in a grid.
 * 
 * Supports:
 * - Role-based configuration (Admin only)
 * - Toggleable insight tiles
 * - Configurable comparison modes
 */
export function InsightsPanel() {
  const { transactions, role, insightsConfig } = useAppStore();
  const [showConfig, setShowConfig] = useState(false);

  // Derived Insights - Memoized for performance
  const insights = useMemo(() => {
    if (transactions.length === 0) return null;

    return {
      topCategory: getHighestSpendingCategory(transactions),
      comparison: getMonthlyComparison(transactions),
      savings: getSavingsRate(transactions),
      largest: getLargestExpense(transactions),
    };
  }, [transactions]);

  if (!insights) {
    return (
      <div className="p-8 text-center bg-[var(--color-surface)] border border-dashed border-[var(--color-border)] rounded-2xl">
        <div className="flex justify-center mb-4 text-[var(--color-text-muted)]">
          <Zap size={32} strokeWidth={1.5} />
        </div>
        <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">
          Waiting for Insights
        </h3>
        <p className="text-xs text-[var(--color-text-muted)] mt-1">
          Add more transactions to unlock meaningful financial patterns.
        </p>
      </div>
    );
  }

  const isAdmin = role === 'admin';

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between relative px-2">
        <h2 className="text-[12px] font-bold text-[var(--color-text-muted)] uppercase tracking-widest flex items-center gap-2">
          <Zap size={14} className="text-amber-500 fill-amber-500" />
          Financial Insights
        </h2>
        
        {isAdmin && (
          <button 
            onClick={() => setShowConfig(!showConfig)}
            className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
              showConfig 
                ? 'bg-blue-500/10 border-blue-500/30 text-blue-600' 
                : 'bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-text-secondary)]'
            }`}
          >
            <Settings2 size={16} />
          </button>
        )}

        {showConfig && isAdmin && <InsightsConfigForm onClose={() => setShowConfig(false)} />}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Top Category Insight */}
        {insightsConfig.showTopCategory && insights.topCategory && (
          <InsightCard 
            title="Top Category"
            value={insights.topCategory.category}
            subtitle={`${insights.topCategory.percentage.toFixed(0)}% of your spending`}
            trend="up"
            trendLabel={formatCurrency(insights.topCategory.amount)}
            icon={ShoppingBag}
            color="blue"
          />
        )}

        {/* Monthly Comparison Insight */}
        {insightsConfig.showMonthlyComparison && insights.comparison && (
          <InsightCard 
            title="Monthly Expenses"
            value={formatCurrency(insights.comparison.currentExpenses)}
            subtitle={`${insights.comparison.deltaPercent > 0 ? '+' : ''}${insights.comparison.deltaPercent.toFixed(1)}% vs last month`}
            trend={insights.comparison.direction}
            trendLabel={formatCurrency(Math.abs(insights.comparison.deltaAmount))}
            icon={ArrowUpRight}
            color={insights.comparison.direction === 'up' ? 'red' : 'green'}
          />
        )}

        {/* Savings Rate Insight */}
        {insightsConfig.showSavingsRate && insights.savings && (
          <InsightCard 
            title="Savings Rate"
            value={`${insights.savings.savingsRate.toFixed(1)}%`}
            subtitle={`Saved ${formatCurrency(insights.savings.savings)} this period`}
            icon={Wallet}
            color="green"
            progress={insights.savings.savingsRate}
          />
        )}

        {/* Largest Expense Insight */}
        {insightsConfig.showLargestExpense && insights.largest && (
          <InsightCard 
            title="Largest Expense"
            value={formatCurrency(insights.largest.amount)}
            subtitle={`${insights.largest.description} · ${insights.largest.category}`}
            icon={ShoppingBag}
            color="gray"
          />
        )}
      </div>
    </div>
  );
}
