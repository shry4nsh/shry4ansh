'use client';

import { Search, X, RotateCcw } from 'lucide-react';
import type { TransactionType, TransactionCategory, GridFilterState } from '@/src/lib/types';
import { TRANSACTION_CATEGORIES } from '@/src/lib/types';

/**
 * GridFilters – Compact filter row beneath the status chips.
 *
 * Mirrors the "All Shipments / Select All / Clear / date range / search"
 * bar from the reference. Provides search, type, category, account,
 * and date range controls in a single row.
 */

interface GridFiltersProps {
  filters: GridFilterState;
  onFilterChange: (partial: Partial<GridFilterState>) => void;
  onClear: () => void;
  accounts: string[];
  filteredCount: number;
  totalCount: number;
}

export function GridFilters({
  filters,
  onFilterChange,
  onClear,
  accounts,
  filteredCount,
  totalCount,
}: GridFiltersProps) {
  const hasActiveFilters =
    filters.search !== '' ||
    filters.type !== 'all' ||
    filters.category !== 'all' ||
    filters.account !== 'all' ||
    filters.dateFrom !== '' ||
    filters.dateTo !== '';

  return (
    <div className="px-4 py-3 border-b border-[var(--color-border)] space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        {/* Search */}
        <div className="relative flex-1 min-w-[200px] max-w-[320px]">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]"
          />
          <input
            type="text"
            placeholder="Search description, merchant, reference…"
            value={filters.search}
            onChange={(e) => onFilterChange({ search: e.target.value })}
            className="
              w-full pl-8 pr-3 py-[7px]
              text-[13px] text-[var(--color-text-primary)]
              bg-[var(--color-surface)]
              border border-[var(--color-border)]
              rounded-[var(--radius-input)]
              placeholder:text-[var(--color-text-muted)]
              focus:outline-none focus:ring-2 focus:ring-[#16a34a]/20 focus:border-[#16a34a]
              transition-colors
            "
          />
          {filters.search && (
            <button
              onClick={() => onFilterChange({ search: '' })}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] cursor-pointer"
            >
              <X size={12} />
            </button>
          )}
        </div>

        {/* Type */}
        <select
          value={filters.type}
          onChange={(e) => onFilterChange({ type: e.target.value as TransactionType | 'all' })}
          className="px-3 py-[7px] text-[13px] bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-input)] text-[var(--color-text-primary)] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#16a34a]/20 focus:border-[#16a34a] appearance-none pr-7 bg-[url(&quot;data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23737373' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E&quot;)] bg-[length:12px_12px] bg-[position:right_0.5rem_center] bg-no-repeat"
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        {/* Category */}
        <select
          value={filters.category}
          onChange={(e) =>
            onFilterChange({ category: e.target.value as TransactionCategory | 'all' })
          }
          className="px-3 py-[7px] text-[13px] bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-input)] text-[var(--color-text-primary)] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#16a34a]/20 focus:border-[#16a34a] appearance-none pr-7 bg-[url(&quot;data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23737373' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E&quot;)] bg-[length:12px_12px] bg-[position:right_0.5rem_center] bg-no-repeat"
        >
          <option value="all">All Categories</option>
          {TRANSACTION_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        {/* Account */}
        <select
          value={filters.account}
          onChange={(e) => onFilterChange({ account: e.target.value })}
          className="px-3 py-[7px] text-[13px] bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-input)] text-[var(--color-text-primary)] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#16a34a]/20 focus:border-[#16a34a] appearance-none pr-7 bg-[url(&quot;data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23737373' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E&quot;)] bg-[length:12px_12px] bg-[position:right_0.5rem_center] bg-no-repeat"
        >
          <option value="all">All Accounts</option>
          {accounts.map((acc) => (
            <option key={acc} value={acc}>
              {acc}
            </option>
          ))}
        </select>

        {/* Date From */}
        <input
          type="date"
          value={filters.dateFrom}
          onChange={(e) => onFilterChange({ dateFrom: e.target.value })}
          className="px-3 py-[7px] text-[13px] bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-input)] text-[var(--color-text-primary)] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#16a34a]/20 focus:border-[#16a34a]"
          placeholder="From"
        />
        <span className="text-[12px] text-[var(--color-text-muted)]">—</span>
        {/* Date To */}
        <input
          type="date"
          value={filters.dateTo}
          onChange={(e) => onFilterChange({ dateTo: e.target.value })}
          className="px-3 py-[7px] text-[13px] bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-input)] text-[var(--color-text-primary)] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#16a34a]/20 focus:border-[#16a34a]"
          placeholder="To"
        />

        {/* Clear Filters */}
        {hasActiveFilters && (
          <button
            onClick={onClear}
            className="
              flex items-center gap-1.5 px-3 py-[7px]
              text-[12px] font-medium
              text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]
              border border-[var(--color-border)] rounded-[var(--radius-input)]
              hover:bg-[var(--color-surface-secondary)]
              transition-colors cursor-pointer
            "
          >
            <RotateCcw size={12} />
            Clear Filters
          </button>
        )}
      </div>

      {/* Count */}
      <p className="text-[12px] text-[var(--color-text-muted)]">
        Showing{' '}
        <span className="font-medium text-[var(--color-text-secondary)]">{filteredCount}</span> of{' '}
        <span className="font-medium text-[var(--color-text-secondary)]">{totalCount}</span>{' '}
        transactions
      </p>
    </div>
  );
}
