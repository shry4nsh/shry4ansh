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

const ROW_HEIGHT = 48;

// Fixed column widths — shared between header and body for pixel-perfect alignment
const COL = {
  date: '110px',
  description: '1fr',
  category: '120px',
  type: '90px',
  amount: '130px',
  actions: '70px',
} as const;

function getGridTemplate(isAdmin: boolean) {
  const cols = [COL.date, COL.description, COL.category, COL.type, COL.amount];
  if (isAdmin) cols.push(COL.actions);
  return cols.join(' ');
}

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
  const gridTemplate = getGridTemplate(isAdmin);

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
        return <ArrowUpDown size={11} className="text-[var(--color-text-muted)]" />;
      return filters.sortDir === 'asc' ? (
        <ArrowUp size={11} className="text-[var(--color-primary-500)]" />
      ) : (
        <ArrowDown size={11} className="text-[var(--color-primary-500)]" />
      );
    },
    [filters.sortBy, filters.sortDir]
  );

  const virtualizer = useVirtualizer({
    count: transactions.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => ROW_HEIGHT,
    overscan: 10,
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
      {/* ── Fixed Header ─────────────────────────────────────────── */}
      <div
        className="grid items-center border-b border-[var(--color-border)] bg-[var(--color-surface-secondary)] px-4"
        style={{ gridTemplateColumns: gridTemplate, height: '40px', minWidth: '700px' }}
      >
        <button
          onClick={() => toggleSort('date')}
          className="flex items-center gap-1 text-[10px] font-semibold text-[var(--color-text-muted)] uppercase tracking-wider hover:text-[var(--color-text-secondary)] transition-colors cursor-pointer"
        >
          Date <SortIcon field="date" />
        </button>

        <span className="text-[10px] font-semibold text-[var(--color-text-muted)] uppercase tracking-wider pl-2">
          Description
        </span>

        <span className="text-[10px] font-semibold text-[var(--color-text-muted)] uppercase tracking-wider">
          Category
        </span>

        <span className="text-[10px] font-semibold text-[var(--color-text-muted)] uppercase tracking-wider">
          Type
        </span>

        <button
          onClick={() => toggleSort('amount')}
          className="flex items-center justify-end gap-1 text-[10px] font-semibold text-[var(--color-text-muted)] uppercase tracking-wider hover:text-[var(--color-text-secondary)] transition-colors cursor-pointer"
        >
          Amount <SortIcon field="amount" />
        </button>

        {isAdmin && (
          <span className="text-[10px] font-semibold text-[var(--color-text-muted)] uppercase tracking-wider text-center">
            Actions
          </span>
        )}
      </div>

      {/* ── Virtualized Body ──────────────────────────────────────── */}
      <div
        ref={parentRef}
        className="overflow-y-auto overflow-x-auto"
        style={{ maxHeight: '600px' }}
      >
        <div
          style={{
            height: `${virtualizer.getTotalSize()}px`,
            position: 'relative',
            minWidth: '700px',
          }}
        >
          {virtualizer.getVirtualItems().map((virtualRow) => {
            const tx = transactions[virtualRow.index];
            return (
              <div
                key={tx.id}
                className="grid items-center border-b border-[var(--color-border-subtle)] hover:bg-[var(--color-surface-secondary)] transition-colors px-4"
                style={{
                  gridTemplateColumns: gridTemplate,
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: `${virtualRow.size}px`,
                  transform: `translateY(${virtualRow.start}px)`,
                }}
              >
                {/* Date */}
                <span className="text-[12px] text-[var(--color-text-secondary)] whitespace-nowrap tabular-nums">
                  {formatDate(tx.date)}
                </span>

                {/* Description + Account — single line */}
                <div className="pl-2 overflow-hidden flex items-center gap-1.5">
                  <span className="text-[13px] font-medium text-[var(--color-text-primary)] truncate">
                    {tx.description}
                  </span>
                  {tx.account && (
                    <span className="text-[10px] text-[var(--color-text-muted)] shrink-0">
                      · {tx.account}
                    </span>
                  )}
                </div>

                {/* Category */}
                <span>
                  <Badge variant="muted">{tx.category}</Badge>
                </span>

                {/* Type */}
                <span>
                  <Badge variant={tx.type === 'income' ? 'success' : 'danger'}>
                    {tx.type === 'income' ? 'Income' : 'Expense'}
                  </Badge>
                </span>

                {/* Amount */}
                <span
                  className={`text-[13px] font-semibold text-right whitespace-nowrap tabular-nums font-mono ${
                    tx.type === 'income'
                      ? 'text-[var(--color-success-500)]'
                      : 'text-[var(--color-danger-500)]'
                  }`}
                >
                  {tx.type === 'income' ? '+' : '-'}
                  {formatCurrency(tx.amount)}
                </span>

                {/* Actions */}
                {isAdmin && (
                  <span className="flex justify-center">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onEdit?.(tx)}
                      aria-label={`Edit ${tx.description}`}
                    >
                      <Pencil size={13} />
                    </Button>
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Footer ────────────────────────────────────────────────── */}
      <div className="px-4 py-2 border-t border-[var(--color-border)] bg-[var(--color-surface-secondary)] flex items-center justify-between">
        <p className="text-[10px] text-[var(--color-text-muted)]">
          Rendering {Math.min(virtualizer.getVirtualItems().length, transactions.length)} of{' '}
          {transactions.length} rows (virtualized)
        </p>
        <Badge variant="primary">⚡ Virtual Scroll</Badge>
      </div>
    </Card>
  );
});
