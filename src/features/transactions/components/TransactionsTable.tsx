'use client';

import { ArrowUpDown, ArrowUp, ArrowDown, Pencil } from 'lucide-react';
import { useAppStore } from '@/src/store';
import { canEditTransactions } from '@/src/lib/rbac';
import { Badge } from '@/src/components/ui/Badge';
import { Button } from '@/src/components/ui/Button';
import { EmptyState } from '@/src/components/ui/EmptyState';
import { Card } from '@/src/components/ui/Card';
import { formatCurrency, formatDate } from '@/src/lib/mockData';
import type { Transaction } from '@/src/lib/types';

interface TransactionsTableProps {
  transactions: Transaction[];
  onEdit?: (tx: Transaction) => void;
}

export function TransactionsTable({ transactions, onEdit }: TransactionsTableProps) {
  const role = useAppStore((s) => s.role);
  const filters = useAppStore((s) => s.filters);
  const setFilters = useAppStore((s) => s.setFilters);
  const resetFilters = useAppStore((s) => s.resetFilters);
  const isAdmin = canEditTransactions(role);

  const toggleSort = (field: 'date' | 'amount') => {
    if (filters.sortBy === field) {
      setFilters({ sortDir: filters.sortDir === 'asc' ? 'desc' : 'asc' });
    } else {
      setFilters({ sortBy: field, sortDir: 'desc' });
    }
  };

  const SortIcon = ({ field }: { field: 'date' | 'amount' }) => {
    if (filters.sortBy !== field) return <ArrowUpDown size={12} className="text-[var(--color-text-muted)]" />;
    return filters.sortDir === 'asc'
      ? <ArrowUp size={12} className="text-[var(--color-primary-600)]" />
      : <ArrowDown size={12} className="text-[var(--color-primary-600)]" />;
  };

  if (transactions.length === 0) {
    return (
      <Card>
        <EmptyState
          title="No transactions found"
          description="No transactions match your current filters. Try adjusting your search or filters."
          action={
            <Button variant="secondary" size="sm" onClick={resetFilters}>
              Clear all filters
            </Button>
          }
        />
      </Card>
    );
  }

  return (
    <Card noPadding className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--color-border)] bg-[var(--color-surface-secondary)]">
              <th className="text-left px-5 py-3">
                <button
                  onClick={() => toggleSort('date')}
                  className="flex items-center gap-1.5 text-[10px] font-semibold text-[var(--color-text-muted)] uppercase tracking-wider hover:text-[var(--color-text-secondary)] transition-colors cursor-pointer"
                >
                  Date <SortIcon field="date" />
                </button>
              </th>
              <th className="text-left px-5 py-3 text-[10px] font-semibold text-[var(--color-text-muted)] uppercase tracking-wider">
                Description
              </th>
              <th className="text-left px-5 py-3 text-[10px] font-semibold text-[var(--color-text-muted)] uppercase tracking-wider">
                Category
              </th>
              <th className="text-left px-5 py-3 text-[10px] font-semibold text-[var(--color-text-muted)] uppercase tracking-wider">
                Type
              </th>
              <th className="text-right px-5 py-3">
                <button
                  onClick={() => toggleSort('amount')}
                  className="flex items-center gap-1.5 text-[10px] font-semibold text-[var(--color-text-muted)] uppercase tracking-wider hover:text-[var(--color-text-secondary)] transition-colors ml-auto cursor-pointer"
                >
                  Amount <SortIcon field="amount" />
                </button>
              </th>
              {isAdmin && (
                <th className="text-center px-5 py-3 text-[10px] font-semibold text-[var(--color-text-muted)] uppercase tracking-wider">
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx) => (
              <tr
                key={tx.id}
                className="border-b border-[var(--color-border-subtle)] hover:bg-[var(--color-surface-secondary)] transition-colors last:border-0"
              >
                <td className="px-5 py-3.5 text-xs text-[var(--color-text-secondary)] whitespace-nowrap">
                  {formatDate(tx.date)}
                </td>
                <td className="px-5 py-3.5">
                  <p className="text-sm font-medium text-[var(--color-text-primary)] truncate max-w-[260px]">
                    {tx.description}
                  </p>
                  {tx.account && (
                    <p className="text-[10px] text-[var(--color-text-muted)] mt-0.5">{tx.account}</p>
                  )}
                </td>
                <td className="px-5 py-3.5">
                  <Badge variant="muted">{tx.category}</Badge>
                </td>
                <td className="px-5 py-3.5">
                  <Badge variant={tx.type === 'income' ? 'success' : 'danger'}>
                    {tx.type === 'income' ? 'Income' : 'Expense'}
                  </Badge>
                </td>
                <td className="px-5 py-3.5 text-right whitespace-nowrap">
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
                {isAdmin && (
                  <td className="px-5 py-3.5 text-center">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onEdit?.(tx)}
                      aria-label={`Edit ${tx.description}`}
                    >
                      <Pencil size={14} />
                    </Button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
