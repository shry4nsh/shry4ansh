'use client';

import { memo } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Card, CardHeader, CardTitle } from '@/src/components/ui/Card';
import { Badge } from '@/src/components/ui/Badge';
import { formatCurrency, formatDate } from '@/src/lib/mockData';
import type { Transaction } from '@/src/lib/types';

interface RecentTransactionsProps {
  transactions: Transaction[];
}

export const RecentTransactions = memo(function RecentTransactions({ transactions }: RecentTransactionsProps) {
  // Show last 7 transactions sorted by date desc
  const recent = [...transactions]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 7);

  return (
    <Card className="animate-fade-in stagger-4" noPadding>
      <div className="px-6 pt-6 pb-3">
        <CardHeader className="!mb-0">
          <CardTitle>Recent Transactions</CardTitle>
          <Link
            href="/transactions"
            className="flex items-center gap-1 text-xs font-medium text-[var(--color-primary-600)] hover:text-[var(--color-primary-700)] transition-colors"
          >
            View all
            <ArrowRight size={12} />
          </Link>
        </CardHeader>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-t border-b border-[var(--color-border)]">
              <th className="text-left px-6 py-2.5 text-[10px] font-semibold text-[var(--color-text-muted)] uppercase tracking-wider">Date</th>
              <th className="text-left px-6 py-2.5 text-[10px] font-semibold text-[var(--color-text-muted)] uppercase tracking-wider">Description</th>
              <th className="text-left px-6 py-2.5 text-[10px] font-semibold text-[var(--color-text-muted)] uppercase tracking-wider">Category</th>
              <th className="text-right px-6 py-2.5 text-[10px] font-semibold text-[var(--color-text-muted)] uppercase tracking-wider">Amount</th>
            </tr>
          </thead>
          <tbody>
            {recent.map((tx) => (
              <tr
                key={tx.id}
                className="border-b border-[var(--color-border-subtle)] hover:bg-[var(--color-surface-secondary)] transition-colors last:border-0"
              >
                <td className="px-6 py-3 text-xs text-[var(--color-text-secondary)] whitespace-nowrap">
                  {formatDate(tx.date)}
                </td>
                <td className="px-6 py-3 text-sm text-[var(--color-text-primary)] font-medium truncate max-w-[200px]">
                  {tx.description}
                </td>
                <td className="px-6 py-3">
                  <Badge variant="muted">{tx.category}</Badge>
                </td>
                <td className="px-6 py-3 text-right whitespace-nowrap">
                  <span
                    className={`text-sm font-semibold ${
                      tx.type === 'income'
                        ? 'text-[var(--color-success-600)] dark:text-[var(--color-success-500)]'
                        : 'text-[var(--color-danger-600)] dark:text-[var(--color-danger-500)]'
                    }`}
                  >
                    {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
});
