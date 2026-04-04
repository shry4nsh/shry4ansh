'use client';

import { memo, useCallback } from 'react';
import {
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Eye,
  Pencil,
  ArrowDownLeft,
  ArrowUpRight,
  ArrowLeftRight,
} from 'lucide-react';
import { formatCurrency, formatDate } from '@/src/lib/mockData';
import type { Transaction, GridFilterState } from '@/src/lib/types';

/**
 * GridTable – Dense data table with sticky header, row selection,
 * sort controls, and horizontal scrolling.
 *
 * Columns (left → right):
 *   Checkbox | Date | Description + Memo | Category | Account |
 *   Direction badge | Status | Amount | Running Balance | Actions
 *
 * Mirrors the dense shipment grid from the reference:
 *   - Subtle row borders, alternating background on hover
 *   - Sticky header row
 *   - Compact row height
 *   - Green selected row highlight
 *   - Checkbox + action buttons per row
 */

interface GridTableProps {
  transactions: Transaction[];
  selectedIds: Set<string>;
  onToggleRow: (id: string) => void;
  onToggleAll: () => void;
  filters: GridFilterState;
  onSortChange: (partial: Partial<GridFilterState>) => void;
  isAdmin: boolean;
  onEdit?: (tx: Transaction) => void;
  onView?: (tx: Transaction) => void;
}

/* ── Status color map ─────────────────────────────────────────────────────── */
const STATUS_COLORS: Record<string, { text: string; bg: string }> = {
  cleared: { text: 'text-[#16a34a] dark:text-[#22c55e]', bg: 'bg-[#16a34a]/8 dark:bg-[#22c55e]/10' },
  pending: { text: 'text-[#d97706] dark:text-[#f5a623]', bg: 'bg-[#d97706]/8 dark:bg-[#f5a623]/10' },
  failed: { text: 'text-[#dc2626] dark:text-[#ff4444]', bg: 'bg-[#dc2626]/8 dark:bg-[#ff4444]/10' },
  refunded: { text: 'text-[#0070F3] dark:text-[#3291FF]', bg: 'bg-[#0070F3]/8 dark:bg-[#3291FF]/10' },
  disputed: { text: 'text-[#7c3aed] dark:text-[#8b5cf6]', bg: 'bg-[#7c3aed]/8 dark:bg-[#8b5cf6]/10' },
};

/* ── Direction icons ──────────────────────────────────────────────────────── */
const DIRECTION_MAP: Record<string, { icon: typeof ArrowDownLeft; label: string; color: string }> = {
  inflow: { icon: ArrowDownLeft, label: 'Inflow', color: 'text-[#16a34a] dark:text-[#22c55e] bg-[#16a34a]/8 dark:bg-[#22c55e]/10' },
  outflow: { icon: ArrowUpRight, label: 'Outflow', color: 'text-[#dc2626] dark:text-[#ff4444] bg-[#dc2626]/8 dark:bg-[#ff4444]/10' },
  transfer: { icon: ArrowLeftRight, label: 'Transfer', color: 'text-[#0070F3] dark:text-[#3291FF] bg-[#0070F3]/8 dark:bg-[#3291FF]/10' },
};

export const GridTable = memo(function GridTable({
  transactions,
  selectedIds,
  onToggleRow,
  onToggleAll,
  filters,
  onSortChange,
  isAdmin,
  onEdit,
  onView,
}: GridTableProps) {
  const allSelected =
    transactions.length > 0 && transactions.every((tx) => selectedIds.has(tx.id));
  const someSelected =
    !allSelected && transactions.some((tx) => selectedIds.has(tx.id));

  const toggleSort = useCallback(
    (field: 'date' | 'amount') => {
      if (filters.sortBy === field) {
        onSortChange({ sortDir: filters.sortDir === 'asc' ? 'desc' : 'asc' });
      } else {
        onSortChange({ sortBy: field, sortDir: 'desc' });
      }
    },
    [filters.sortBy, filters.sortDir, onSortChange]
  );

  const SortIcon = ({ field }: { field: 'date' | 'amount' }) => {
    if (filters.sortBy !== field)
      return <ArrowUpDown size={11} className="text-[var(--color-text-muted)]" />;
    return filters.sortDir === 'asc' ? (
      <ArrowUp size={11} className="text-[#16a34a]" />
    ) : (
      <ArrowDown size={11} className="text-[#16a34a]" />
    );
  };

  if (transactions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <p className="text-[15px] font-medium text-[var(--color-text-secondary)]">
          No transactions found
        </p>
        <p className="text-[13px] text-[var(--color-text-muted)] mt-1">
          Adjust your filters or tab selection to see results.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left" style={{ minWidth: '1100px' }}>
        {/* ── Sticky Header ────────────────────────────────────────── */}
        <thead className="sticky top-0 z-10">
          <tr className="bg-[var(--color-surface-secondary)] border-b border-[var(--color-border)]">
            {/* Checkbox */}
            <th className="w-[40px] px-3 py-2.5">
              <input
                type="checkbox"
                checked={allSelected}
                ref={(el) => {
                  if (el) el.indeterminate = someSelected;
                }}
                onChange={onToggleAll}
                className="w-3.5 h-3.5 rounded border-[var(--color-border)] accent-[#16a34a] cursor-pointer"
              />
            </th>

            {/* Date (sortable) */}
            <th className="px-3 py-2.5 min-w-[115px]">
              <button
                onClick={() => toggleSort('date')}
                className="flex items-center gap-1 text-[11px] font-semibold text-[var(--color-text-muted)] uppercase tracking-wider hover:text-[var(--color-text-secondary)] cursor-pointer"
              >
                Date <SortIcon field="date" />
              </button>
            </th>

            {/* Description */}
            <th className="px-3 py-2.5 min-w-[200px]">
              <span className="text-[11px] font-semibold text-[var(--color-text-muted)] uppercase tracking-wider">
                Description
              </span>
            </th>

            {/* Category */}
            <th className="px-3 py-2.5 min-w-[100px]">
              <span className="text-[11px] font-semibold text-[var(--color-text-muted)] uppercase tracking-wider">
                Category
              </span>
            </th>

            {/* Account */}
            <th className="px-3 py-2.5 min-w-[100px]">
              <span className="text-[11px] font-semibold text-[var(--color-text-muted)] uppercase tracking-wider">
                Account
              </span>
            </th>

            {/* Direction */}
            <th className="px-3 py-2.5 min-w-[90px]">
              <span className="text-[11px] font-semibold text-[var(--color-text-muted)] uppercase tracking-wider">
                Direction
              </span>
            </th>

            {/* Status */}
            <th className="px-3 py-2.5 min-w-[100px]">
              <span className="text-[11px] font-semibold text-[var(--color-text-muted)] uppercase tracking-wider">
                Status
              </span>
            </th>

            {/* Amount (sortable) */}
            <th className="px-3 py-2.5 min-w-[110px] text-right">
              <button
                onClick={() => toggleSort('amount')}
                className="flex items-center justify-end gap-1 ml-auto text-[11px] font-semibold text-[var(--color-text-muted)] uppercase tracking-wider hover:text-[var(--color-text-secondary)] cursor-pointer"
              >
                Amount <SortIcon field="amount" />
              </button>
            </th>

            {/* Running Balance – hidden on mobile */}
            <th className="px-3 py-2.5 min-w-[110px] text-right hidden xl:table-cell">
              <span className="text-[11px] font-semibold text-[var(--color-text-muted)] uppercase tracking-wider">
                Balance
              </span>
            </th>

            {/* Actions */}
            <th className="px-3 py-2.5 w-[90px] text-center">
              <span className="text-[11px] font-semibold text-[var(--color-text-muted)] uppercase tracking-wider">
                Actions
              </span>
            </th>
          </tr>
        </thead>

        {/* ── Body ──────────────────────────────────────────────────── */}
        <tbody>
          {transactions.map((tx, idx) => {
            const isSelected = selectedIds.has(tx.id);
            const dir = DIRECTION_MAP[tx.direction] || DIRECTION_MAP.outflow;
            const statusColor = STATUS_COLORS[tx.status] || STATUS_COLORS.pending;
            const DirIcon = dir.icon;

            return (
              <tr
                key={tx.id}
                className={`
                  border-b border-[var(--color-border-subtle)]
                  transition-colors group
                  ${isSelected
                    ? 'bg-[#16a34a]/5 dark:bg-[#22c55e]/5'
                    : idx % 2 === 0
                      ? 'bg-[var(--color-surface-elevated)]'
                      : 'bg-[var(--color-surface)]'
                  }
                  hover:bg-[#16a34a]/[0.04] dark:hover:bg-[#22c55e]/[0.04]
                `}
              >
                {/* Checkbox */}
                <td className="px-3 py-2">
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => onToggleRow(tx.id)}
                    className="w-3.5 h-3.5 rounded border-[var(--color-border)] accent-[#16a34a] cursor-pointer"
                  />
                </td>

                {/* Date */}
                <td className="px-3 py-2">
                  <span className="text-[13px] text-[var(--color-text-primary)] font-medium whitespace-nowrap tabular-nums">
                    {formatDate(tx.date)}
                  </span>
                </td>

                {/* Description + Memo */}
                <td className="px-3 py-2 max-w-[260px]">
                  <div className="truncate text-[13px] font-medium text-[var(--color-text-primary)]">
                    {tx.description}
                  </div>
                  {tx.memo && (
                    <div className="truncate text-[11px] text-[var(--color-text-muted)] mt-0.5">
                      {tx.memo}
                    </div>
                  )}
                </td>

                {/* Category */}
                <td className="px-3 py-2">
                  <span className="text-[12px] text-[var(--color-text-secondary)]">{tx.category}</span>
                </td>

                {/* Account */}
                <td className="px-3 py-2">
                  <span className="text-[12px] text-[var(--color-text-secondary)]">{tx.account}</span>
                </td>

                {/* Direction badge */}
                <td className="px-3 py-2">
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium ${dir.color}`}
                  >
                    <DirIcon size={11} />
                    {dir.label}
                  </span>
                </td>

                {/* Status */}
                <td className="px-3 py-2">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold capitalize ${statusColor.text} ${statusColor.bg}`}
                  >
                    {tx.status}
                  </span>
                </td>

                {/* Amount */}
                <td className="px-3 py-2 text-right">
                  <span
                    className={`text-[13px] font-semibold tabular-nums font-mono whitespace-nowrap ${
                      tx.type === 'income'
                        ? 'text-[#16a34a] dark:text-[#22c55e]'
                        : 'text-[#dc2626] dark:text-[#ff4444]'
                    }`}
                  >
                    {tx.type === 'income' ? '+' : '−'}
                    {formatCurrency(tx.amount)}
                  </span>
                </td>

                {/* Running Balance – hidden on mobile */}
                <td className="px-3 py-2 text-right hidden xl:table-cell">
                  <span className="text-[12px] font-mono text-[var(--color-text-muted)] tabular-nums">
                    {formatCurrency(tx.runningBalance || 0)}
                  </span>
                </td>

                {/* Actions */}
                <td className="px-3 py-2">
                  <div className="flex items-center justify-center gap-1">
                    <button
                      onClick={() => onView?.(tx)}
                      className="p-1.5 rounded-md text-[var(--color-text-muted)] hover:text-[#16a34a] hover:bg-[#16a34a]/8 transition-colors cursor-pointer"
                      title="View Details"
                    >
                      <Eye size={14} />
                    </button>
                    {isAdmin && (
                      <button
                        onClick={() => onEdit?.(tx)}
                        className="p-1.5 rounded-md text-[var(--color-text-muted)] hover:text-[#16a34a] hover:bg-[#16a34a]/8 transition-colors cursor-pointer"
                        title="Edit"
                      >
                        <Pencil size={14} />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
});
