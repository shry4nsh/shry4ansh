'use client';

import { useState, useMemo, useCallback } from 'react';
import { useAppStore } from '@/src/store';
import { canEditTransactions } from '@/src/lib/rbac';
import { TransactionFormDrawer } from '@/src/features/transactions/components/TransactionFormDrawer';
import {
  GroupTabs,
  StatusChips,
  SelectionBar,
  GridTable,
  Pagination,
} from '@/src/features/transactions/components/grid';
import type {
  Transaction,
  TransactionGroup,
  TransactionStatus,
  GridFilterState,
} from '@/src/lib/types';

const DEFAULT_GRID_FILTERS: GridFilterState = {
  group: 'all',
  status: 'all',
  search: '',
  type: 'all',
  category: 'all',
  account: 'all',
  dateFrom: '',
  dateTo: '',
  sortBy: 'date',
  sortDir: 'desc',
};

export default function TransactionsPage() {
  const role = useAppStore((s) => s.role);
  const isAdmin = canEditTransactions(role);
  const allTransactions = useAppStore((s) => s.transactions);
  const updateTransaction = useAppStore((s) => s.updateTransaction);

  // ── Local grid state ────────────────────────────────────────────────────
  const [filters, setFilters] = useState<GridFilterState>({ ...DEFAULT_GRID_FILTERS });
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(50);

  // Drawer state
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingTx, setEditingTx] = useState<Transaction | null>(null);

  const handleFilterChange = useCallback((partial: Partial<GridFilterState>) => {
    setFilters((prev) => ({ ...prev, ...partial }));
    setCurrentPage(1); // reset to page 1 on any filter change
  }, []);

  const handleGroupChange = useCallback(
    (group: TransactionGroup | 'all') => {
      handleFilterChange({ group, status: 'all' }); // reset status when switching tabs
      setSelectedIds(new Set());
    },
    [handleFilterChange]
  );

  const handleStatusChange = useCallback(
    (status: TransactionStatus | 'all') => {
      handleFilterChange({ status });
    },
    [handleFilterChange]
  );

  const clearFilters = useCallback(() => {
    setFilters((prev) => ({
      ...DEFAULT_GRID_FILTERS,
      group: prev.group,    // keep the active tab
      status: prev.status,  // keep the active status chip
    }));
    setCurrentPage(1);
  }, []);

  // ── Derived: accounts list ──────────────────────────────────────────────
  const accounts = useMemo(
    () => Array.from(new Set(allTransactions.map((t) => t.account))).sort(),
    [allTransactions]
  );

  // ── Derived: filtered + sorted transactions ─────────────────────────────
  /**
   * getFilteredTransactions – applies group, status, and all column filters.
   * This is a pure derivation and can easily move to a server-side query.
   */
  const filteredTransactions = useMemo(() => {
    let result = [...allTransactions];

    // 1. Group tab
    if (filters.group !== 'all') {
      result = result.filter((tx) => tx.group === filters.group);
    }

    // 2. Status chip
    if (filters.status !== 'all') {
      result = result.filter((tx) => tx.status === filters.status);
    }

    // 3. Search
    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        (tx) =>
          tx.description.toLowerCase().includes(q) ||
          tx.category.toLowerCase().includes(q) ||
          (tx.memo && tx.memo.toLowerCase().includes(q)) ||
          (tx.reference && tx.reference.toLowerCase().includes(q))
      );
    }

    // 4. Type
    if (filters.type !== 'all') {
      result = result.filter((tx) => tx.type === filters.type);
    }

    // 5. Category
    if (filters.category !== 'all') {
      result = result.filter((tx) => tx.category === filters.category);
    }

    // 6. Account
    if (filters.account !== 'all') {
      result = result.filter((tx) => tx.account === filters.account);
    }

    // 7. Date range
    if (filters.dateFrom) {
      result = result.filter((tx) => tx.date >= filters.dateFrom);
    }
    if (filters.dateTo) {
      result = result.filter((tx) => tx.date <= filters.dateTo);
    }

    // 8. Sort
    result.sort((a, b) => {
      let cmp = 0;
      if (filters.sortBy === 'date') {
        cmp = a.date.localeCompare(b.date);
      } else {
        cmp = a.amount - b.amount;
      }
      return filters.sortDir === 'asc' ? cmp : -cmp;
    });

    return result;
  }, [allTransactions, filters]);

  // ── Derived: paginated slice ────────────────────────────────────────────
  const paginatedTransactions = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredTransactions.slice(start, start + pageSize);
  }, [filteredTransactions, currentPage, pageSize]);

  // ── Selection handlers ──────────────────────────────────────────────────
  const handleToggleRow = useCallback((id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const handleToggleAll = useCallback(() => {
    setSelectedIds((prev) => {
      const allOnPage = paginatedTransactions.map((tx) => tx.id);
      const allSelected = allOnPage.every((id) => prev.has(id));
      if (allSelected) {
        // deselect all on page
        const next = new Set(prev);
        allOnPage.forEach((id) => next.delete(id));
        return next;
      }
      // select all on page
      const next = new Set(prev);
      allOnPage.forEach((id) => next.add(id));
      return next;
    });
  }, [paginatedTransactions]);

  const handleSelectAll = useCallback(() => {
    setSelectedIds(new Set(filteredTransactions.map((tx) => tx.id)));
  }, [filteredTransactions]);

  const handleClearSelection = useCallback(() => {
    setSelectedIds(new Set());
  }, []);

  // ── Bulk actions ────────────────────────────────────────────────────────
  const handleBulkAction = useCallback(
    (action: string) => {
      const ids = Array.from(selectedIds);

      if (action === 'mark_cleared') {
        ids.forEach((id) => updateTransaction(id, { status: 'cleared' }));
        setSelectedIds(new Set());
      } else if (action === 'mark_pending') {
        ids.forEach((id) => updateTransaction(id, { status: 'pending' }));
        setSelectedIds(new Set());
      } else if (action === 'export_csv') {
        const selected = allTransactions.filter((tx) => selectedIds.has(tx.id));
        const headers = ['Date', 'Description', 'Category', 'Type', 'Direction', 'Status', 'Amount', 'Account'];
        const rows = selected.map((tx) => [
          tx.date,
          `"${tx.description}"`,
          tx.category,
          tx.type,
          tx.direction,
          tx.status,
          tx.type === 'income' ? tx.amount : -tx.amount,
          tx.account,
        ]);
        const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `transactions_${new Date().toISOString().split('T')[0]}.csv`;
        link.click();
        URL.revokeObjectURL(url);
        setSelectedIds(new Set());
      } else if (action === 'export_json') {
        const selected = allTransactions.filter((tx) => selectedIds.has(tx.id));
        const json = JSON.stringify(selected, null, 2);
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `transactions_${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        URL.revokeObjectURL(url);
        setSelectedIds(new Set());
      }
    },
    [selectedIds, allTransactions, updateTransaction]
  );

  // ── Drawer handlers ─────────────────────────────────────────────────────
  const handleEdit = (tx: Transaction) => {
    setEditingTx(tx);
    setDrawerOpen(true);
  };
  const handleCloseDrawer = () => {
    setDrawerOpen(false);
    setEditingTx(null);
  };

  return (
    <div className="space-y-5 max-w-[1800px] mx-auto">
      {/* ── Main Grid Card ───────────────────────────────────────────── */}
      <div
        className="
          rounded-[var(--radius-card)]
          bg-[var(--color-surface-elevated)]
          border border-[var(--color-border)]
          overflow-hidden
          transition-theme
        "
      >
        {/* 1. Group Tabs */}
        <GroupTabs
          activeGroup={filters.group}
          onGroupChange={handleGroupChange}
          transactions={allTransactions}
        />

        {/* 2. Status Chips */}
        <div className="border-b border-[var(--color-border)]">
          <StatusChips
            group={filters.group}
            activeStatus={filters.status}
            onStatusChange={handleStatusChange}
            transactions={allTransactions}
          />
        </div>

        {/* 3. Selection Bar + Filters (combined) */}
        <SelectionBar
          selectedCount={selectedIds.size}
          totalCount={paginatedTransactions.length}
          onSelectAll={handleSelectAll}
          onClearSelection={handleClearSelection}
          onBulkAction={handleBulkAction}
          filters={filters}
          onFilterChange={handleFilterChange}
          onClearFilters={clearFilters}
          accounts={accounts}
          filteredCount={filteredTransactions.length}
        />

        {/* 5. Data Table */}
        <GridTable
          transactions={paginatedTransactions}
          selectedIds={selectedIds}
          onToggleRow={handleToggleRow}
          onToggleAll={handleToggleAll}
          filters={filters}
          onSortChange={handleFilterChange}
          isAdmin={isAdmin}
          onEdit={handleEdit}
        />

        {/* 6. Pagination */}
        <Pagination
          currentPage={currentPage}
          totalItems={filteredTransactions.length}
          pageSize={pageSize}
          onPageChange={setCurrentPage}
          onPageSizeChange={setPageSize}
        />
      </div>

      {/* ── Drawer ───────────────────────────────────────────────────── */}
      <TransactionFormDrawer
        open={drawerOpen}
        onClose={handleCloseDrawer}
        editingTransaction={editingTx}
      />
    </div>
  );
}
