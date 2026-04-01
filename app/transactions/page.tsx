'use client';

import { useState } from 'react';
import { Plus, Download } from 'lucide-react';
import { useAppStore } from '@/src/store';
import { canEditTransactions } from '@/src/lib/rbac';
import { useTransactions } from '@/src/features/transactions/hooks/useTransactions';
import { TransactionsFilters } from '@/src/features/transactions/components/TransactionsFilters';
import { TransactionsTable } from '@/src/features/transactions/components/TransactionsTable';
import { TransactionFormDrawer } from '@/src/features/transactions/components/TransactionFormDrawer';
import { Button } from '@/src/components/ui/Button';
import type { Transaction } from '@/src/lib/types';

export default function TransactionsPage() {
  const role = useAppStore((s) => s.role);
  const isAdmin = canEditTransactions(role);
  const { filteredAndSortedTransactions, filteredCount, totalCount } = useTransactions();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingTx, setEditingTx] = useState<Transaction | null>(null);

  const handleEdit = (tx: Transaction) => {
    setEditingTx(tx);
    setDrawerOpen(true);
  };

  const handleAdd = () => {
    setEditingTx(null);
    setDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setDrawerOpen(false);
    setEditingTx(null);
  };

  const handleExportCSV = () => {
    const headers = ['Date', 'Description', 'Category', 'Type', 'Amount', 'Account'];
    const rows = filteredAndSortedTransactions.map((tx) => [
      tx.date,
      `"${tx.description}"`,
      tx.category,
      tx.type,
      tx.type === 'income' ? tx.amount : -tx.amount,
      tx.account || '',
    ]);

    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `transactions_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold text-[var(--color-text-primary)]">
            All Transactions
          </h1>
          <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
            Manage and track your financial transactions
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={handleExportCSV}
          >
            <Download size={14} />
            Export CSV
          </Button>
          {isAdmin && (
            <Button
              variant="primary"
              size="sm"
              onClick={handleAdd}
            >
              <Plus size={14} />
              Add Transaction
            </Button>
          )}
        </div>
      </div>

      {/* Filters */}
      <TransactionsFilters filteredCount={filteredCount} totalCount={totalCount} />

      {/* Table */}
      <TransactionsTable
        transactions={filteredAndSortedTransactions}
        onEdit={handleEdit}
      />

      {/* Drawer */}
      <TransactionFormDrawer
        open={drawerOpen}
        onClose={handleCloseDrawer}
        editingTransaction={editingTx}
      />
    </div>
  );
}
