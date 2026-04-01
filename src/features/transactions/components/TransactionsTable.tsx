'use client';

import { memo, useRef, useCallback } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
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

const ROW_HEIGHT = 56; // pixels per row

/**
 * Virtualized transactions table — only renders rows visible in the viewport.
 *
 * Industry pattern: Financial data grids with 10k+ rows use windowing/virtualization
 * (react-virtual, react-window) to maintain smooth scrolling by only rendering visible rows.
 * This table is designed as a pure, controlled component that accepts `rows` as a prop,
 * making it easy to swap data sources (mock → API → WebSocket).
 */
export const TransactionsTable = memo(function TransactionsTable({
  transactions,
  onEdit,
}: TransactionsTableProps) {
  const role = useAppStore((s) => s.role);
  const filters = useAppStore((s) => s.filters);
  const setFilters = useAppStore((s) => s.setFilters);
  const resetFilters = useAppStore((s) => s.resetFilters);
  const isAdmin = canEditTransactions(role);
  const parentRef = useRef<HTMLDivElement>(null);

  const toggleSort = useCallback(
    (field: 'date' | 'amount') => {
      if (filters.sortBy === field) {
        setFilters({ sortDir: filters.sortDir === 'asc' ? 'desc' : 'asc' });
      } else {
        setFilters({ sortBy: field, sortDir: 'desc' });
      }
    },
    [filters.sortBy, filters.sortDir, setFilters]
  );

  const SortIcon = useCallback(
    ({ field }: { field: 'date' | 'amount' }) => {
      if (filters.sortBy !== field)
        return <ArrowUpDown size={12} className="text-[var(--color-text-muted)]" />;
      return filters.sortDir === 'asc' ? (
        <ArrowUp size={12} className="text-[var(--color-primary-600)]" />
      ) : (
        <ArrowDown size={12} className="text-[var(--color-primary-600)]" />
      );
    },
    [filters.sortBy, filters.sortDir]
  );

  // Virtualization — only renders visible rows
  const virtualizer = useVirtualizer({
    count: transactions.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => ROW_HEIGHT,
    overscan: 10, // Pre-render 10 rows above/below viewport for smooth scrolling
  });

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
      {/* Fixed table header */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--color-border)] bg-[var(--color-surface-secondary)]">
              <th className="text-left px-5 py-3 w-[120px]">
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
              <th className="text-left px-5 py-3 w-[130px] text-[10px] font-semibold text-[var(--color-text-muted)] uppercase tracking-wider">
                Category
              </th>
              <th className="text-left px-5 py-3 w-[100px] text-[10px] font-semibold text-[var(--color-text-muted)] uppercase tracking-wider">
                Type
              </th>
              <th className="text-right px-5 py-3 w-[130px]">
                <button
                  onClick={() => toggleSort('amount')}
                  className="flex items-center gap-1.5 text-[10px] font-semibold text-[var(--color-text-muted)] uppercase tracking-wider hover:text-[var(--color-text-secondary)] transition-colors ml-auto cursor-pointer"
                >
                  Amount <SortIcon field="amount" />
                </button>
              </th>
              {isAdmin && (
                <th className="text-center px-5 py-3 w-[80px] text-[10px] font-semibold text-[var(--color-text-muted)] uppercase tracking-wider">
                  Actions
                </th>
              )}
            </tr>
          </thead>
        </table>
      </div>

      {/* Virtualized scrollable body */}
      <div
        ref={parentRef}
        className="overflow-y-auto overflow-x-auto"
        style={{ maxHeight: '600px' }}
      >
        <div
          style={{
            height: `${virtualizer.getTotalSize()}px`,
            width: '100%',
            position: 'relative',
          }}
        >
          <table className="w-full text-sm" style={{ tableLayout: 'fixed' }}>
            <tbody>
              {virtualizer.getVirtualItems().map((virtualRow) => {
                const tx = transactions[virtualRow.index];
                return (
                  <tr
                    key={tx.id}
                    className="border-b border-[var(--color-border-subtle)] hover:bg-[var(--color-surface-secondary)] transition-colors"
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: `${virtualRow.size}px`,
                      transform: `translateY(${virtualRow.start}px)`,
                      display: 'table-row',
                    }}
                  >
                    <td className="px-5 py-3.5 text-xs text-[var(--color-text-secondary)] whitespace-nowrap w-[120px]">
                      {formatDate(tx.date)}
                    </td>
                    <td className="px-5 py-3.5">
                      <p className="text-sm font-medium text-[var(--color-text-primary)] truncate max-w-[260px]">
                        {tx.description}
                      </p>
                      {tx.account && (
                        <p className="text-[10px] text-[var(--color-text-muted)] mt-0.5">
                          {tx.account}
                        </p>
                      )}
                    </td>
                    <td className="px-5 py-3.5 w-[130px]">
                      <Badge variant="muted">{tx.category}</Badge>
                    </td>
                    <td className="px-5 py-3.5 w-[100px]">
                      <Badge variant={tx.type === 'income' ? 'success' : 'danger'}>
                        {tx.type === 'income' ? 'Income' : 'Expense'}
                      </Badge>
                    </td>
                    <td className="px-5 py-3.5 text-right whitespace-nowrap w-[130px]">
                      <span
                        className={`text-sm font-semibold ${
                          tx.type === 'income'
                            ? 'text-[var(--color-success-600)] dark:text-[var(--color-success-500)]'
                            : 'text-[var(--color-danger-600)] dark:text-[var(--color-danger-500)]'
                        }`}
                      >
                        {tx.type === 'income' ? '+' : '-'}
                        {formatCurrency(tx.amount)}
                      </span>
                    </td>
                    {isAdmin && (
                      <td className="px-5 py-3.5 text-center w-[80px]">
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
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Virtualization info footer */}
      <div className="px-5 py-2 border-t border-[var(--color-border)] bg-[var(--color-surface-secondary)] flex items-center justify-between">
        <p className="text-[10px] text-[var(--color-text-muted)]">
          Rendering {Math.min(virtualizer.getVirtualItems().length, transactions.length)} of {transactions.length} rows (virtualized)
        </p>
        <Badge variant="primary">
          ⚡ Virtual Scroll
        </Badge>
      </div>
    </Card>
  );
});
