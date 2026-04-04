'use client';

import { useState, useRef, useEffect } from 'react';
import { X, ChevronDown, CheckCircle, Clock, Download, Search, RotateCcw } from 'lucide-react';
import type { TransactionType, TransactionCategory, GridFilterState } from '@/src/lib/types';
import { TRANSACTION_CATEGORIES } from '@/src/lib/types';

/**
 * SelectionBar – Combined header row with:
 *   LEFT:  "All Transactions" title + Select All / selection count / Clear / Bulk Action
 *   RIGHT: Search + filter dropdowns + date range + Clear Filters
 *
 * Mirrors the reference shipment grid's top toolbar
 * where title & selection controls sit left and filters sit right.
 */

interface SelectionBarProps {
  selectedCount: number;
  totalCount: number;
  onSelectAll: () => void;
  onClearSelection: () => void;
  onBulkAction: (action: string) => void;
  // Filter props (merged from GridFilters)
  filters: GridFilterState;
  onFilterChange: (partial: Partial<GridFilterState>) => void;
  onClearFilters: () => void;
  accounts: string[];
  filteredCount: number;
}

const BULK_ACTIONS = [
  { key: 'mark_cleared', label: 'Mark as Cleared', icon: CheckCircle },
  { key: 'mark_pending', label: 'Mark as Pending', icon: Clock },
  { key: 'export_csv', label: 'Export Selected as CSV', icon: Download },
  { key: 'export_json', label: 'Export Selected as JSON', icon: Download },
];

const SELECT_CLASS =
  "px-2.5 py-[6px] text-[12px] bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-input)] text-[var(--color-text-primary)] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#16a34a]/20 focus:border-[#16a34a] appearance-none pr-6 bg-[url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 24 24' fill='none' stroke='%23737373' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")] bg-[length:10px_10px] bg-[position:right_0.4rem_center] bg-no-repeat";

export function SelectionBar({
  selectedCount,
  totalCount,
  onSelectAll,
  onClearSelection,
  onBulkAction,
  filters,
  onFilterChange,
  onClearFilters,
  accounts,
  filteredCount,
}: SelectionBarProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  
  // Local state for "staged" date filtering
  const [tempDateFrom, setTempDateFrom] = useState(filters.dateFrom);
  const [tempDateTo, setTempDateTo] = useState(filters.dateTo);

  // Sync back if filters are cleared from outside
  useEffect(() => {
    setTempDateFrom(filters.dateFrom);
    setTempDateTo(filters.dateTo);
  }, [filters.dateFrom, filters.dateTo]);

  const handleApplyDate = () => {
    onFilterChange({ dateFrom: tempDateFrom, dateTo: tempDateTo });
  };

  const hasActiveFilters =
    filters.search !== '' ||
    filters.type !== 'all' ||
    filters.category !== 'all' ||
    filters.account !== 'all' ||
    filters.dateFrom !== '' ||
    filters.dateTo !== '';

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    if (dropdownOpen) document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [dropdownOpen]);

  return (
    <div className="border-b border-[var(--color-border)] bg-[var(--color-surface-secondary)]">
      {/* Main row: Title on left, Filters on right */}
      <div className="flex items-center justify-between px-4 py-2.5 gap-3 flex-wrap">
        {/* ── Left: Title + Selection ──────────────────────────────── */}
        <div className="flex items-center gap-2.5 flex-shrink-0">
          <span className="text-[13px] font-semibold text-[var(--color-text-primary)]">
            All Transactions
          </span>

          <button
            onClick={onSelectAll}
            className="
              px-2 py-0.5 text-[11px] font-medium
              text-[#16a34a] dark:text-[#22c55e]
              border border-[#16a34a]/30 dark:border-[#22c55e]/30
              rounded-[var(--radius-badge)]
              hover:bg-[#16a34a]/8 dark:hover:bg-[#22c55e]/10
              transition-colors cursor-pointer
            "
          >
            Select All
          </button>

          {selectedCount > 0 && (
            <>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-medium bg-[#16a34a]/10 text-[#16a34a] dark:text-[#22c55e] rounded-[var(--radius-badge)]">
                {selectedCount} selected
              </span>
              <button
                onClick={onClearSelection}
                className="
                  inline-flex items-center px-2 py-0.5
                  text-[11px] font-medium text-white
                  bg-[#16a34a] hover:bg-[#15803d]
                  rounded-[var(--radius-badge)]
                  cursor-pointer transition-colors
                "
              >
                Clear
              </button>
            </>
          )}

          {/* Bulk Action dropdown */}
          {selectedCount > 0 && (
            <div ref={dropdownRef} className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="
                  inline-flex items-center gap-1 px-2.5 py-[5px]
                  text-[12px] font-medium
                  border border-[var(--color-border)]
                  rounded-[var(--radius-input)]
                  text-[var(--color-text-primary)]
                  bg-[var(--color-surface)]
                  hover:bg-[var(--color-surface-secondary)]
                  cursor-pointer transition-colors
                "
              >
                Bulk Action
                <ChevronDown size={12} className={`transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {dropdownOpen && (
                <div className="absolute left-0 top-full mt-1 z-30 min-w-[200px] bg-[var(--color-surface-elevated)] border border-[var(--color-border)] rounded-lg shadow-[var(--shadow-elevated)] py-1 animate-fade-in">
                  {BULK_ACTIONS.map((action) => (
                    <button
                      key={action.key}
                      onClick={() => {
                        onBulkAction(action.key);
                        setDropdownOpen(false);
                      }}
                      className="
                        flex items-center gap-2 w-full px-3 py-2
                        text-[13px] text-[var(--color-text-primary)]
                        hover:bg-[var(--color-surface-secondary)]
                        cursor-pointer transition-colors text-left
                      "
                    >
                      <action.icon size={14} className="text-[var(--color-text-muted)]" />
                      {action.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* ── Right: Filters ──────────────────────────────────────── */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Search */}
          <div className="relative">
            <Search
              size={13}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]"
            />
            <input
              type="text"
              placeholder="Search description, merchant, reference…"
              value={filters.search}
              onChange={(e) => onFilterChange({ search: e.target.value })}
              className="
                w-[220px] pl-7 pr-7 py-[6px]
                text-[12px] text-[var(--color-text-primary)]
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
                <X size={11} />
              </button>
            )}
          </div>

          {/* Type */}
          <select
            value={filters.type}
            onChange={(e) => onFilterChange({ type: e.target.value as TransactionType | 'all' })}
            className={SELECT_CLASS}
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
            className={SELECT_CLASS}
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
            className={SELECT_CLASS}
          >
            <option value="all">All Accounts</option>
            {accounts.map((acc, idx) => (
              <option key={`${acc}-${idx}`} value={acc}>
                {acc}
              </option>
            ))}
          </select>

          {/* Date range with Apply button */}
          <div className="flex items-center gap-1.5 px-2 py-0.5 border border-[var(--color-border)] rounded-[var(--radius-input)] bg-[var(--color-surface)]">
            <input
              type="date"
              value={tempDateFrom}
              onChange={(e) => setTempDateFrom(e.target.value)}
              className="bg-transparent text-[12px] text-[var(--color-text-primary)] outline-none border-none cursor-pointer p-1"
            />
            <span className="text-[11px] text-[var(--color-text-muted)]">—</span>
            <input
              type="date"
              value={tempDateTo}
              onChange={(e) => setTempDateTo(e.target.value)}
              className="bg-transparent text-[12px] text-[var(--color-text-primary)] outline-none border-none cursor-pointer p-1"
            />
            <button
              onClick={handleApplyDate}
              disabled={!tempDateFrom || !tempDateTo}
              className={`
                ml-1 p-1 rounded transition-colors cursor-pointer
                ${tempDateFrom && tempDateTo 
                  ? 'bg-[#16a34a] text-white hover:bg-[#15803d]' 
                  : 'bg-[var(--color-surface-secondary)] text-[var(--color-text-muted)] opacity-50 cursor-not-allowed'}
              `}
              title="Apply Date Range"
            >
              <CheckCircle size={14} />
            </button>
          </div>

          {/* Clear Filters */}
          {hasActiveFilters && (
            <button
              onClick={onClearFilters}
              className="
                flex items-center gap-1.5 px-3 py-[6px]
                text-[11px] font-bold uppercase tracking-wider
                bg-emerald-500/10 text-emerald-600 dark:text-emerald-400
                border border-emerald-500/30 rounded-[var(--radius-input)]
                hover:bg-emerald-500/20
                transition-all cursor-pointer animate-fade-in
              "
            >
              <RotateCcw size={11} />
              Clear Filters
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
