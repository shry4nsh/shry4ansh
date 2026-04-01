'use client';

import { Search } from 'lucide-react';
import { useAppStore } from '@/src/store';
import { Input } from '@/src/components/ui/Input';
import { Select } from '@/src/components/ui/Select';
import { TRANSACTION_CATEGORIES } from '@/src/lib/types';
import { getAvailableMonths, getMonthLabel } from '@/src/lib/mockData';

interface TransactionsFiltersProps {
  filteredCount: number;
  totalCount: number;
}

export function TransactionsFilters({ filteredCount, totalCount }: TransactionsFiltersProps) {
  const filters = useAppStore((s) => s.filters);
  const setFilters = useAppStore((s) => s.setFilters);
  const transactions = useAppStore((s) => s.transactions);

  const months = getAvailableMonths(transactions);
  const accounts = Array.from(new Set(transactions.map(t => t.account))).sort();

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
        <Input
          placeholder="Search by description..."
          value={filters.search}
          onChange={(e) => setFilters({ search: e.target.value })}
          icon={<Search size={16} />}
        />
        <Select
          value={filters.type}
          onChange={(e) => setFilters({ type: e.target.value as typeof filters.type })}
          options={[
            { value: 'all', label: 'All Types' },
            { value: 'income', label: 'Income' },
            { value: 'expense', label: 'Expense' },
          ]}
        />
        <Select
          value={filters.category}
          onChange={(e) => setFilters({ category: e.target.value as typeof filters.category })}
          options={[
            { value: 'all', label: 'All Categories' },
            ...TRANSACTION_CATEGORIES.map((c) => ({ value: c, label: c })),
          ]}
        />
        <Select
          value={filters.month}
          onChange={(e) => setFilters({ month: e.target.value })}
          options={[
            { value: 'all', label: 'All Months' },
            ...months.map((m) => ({ value: m, label: getMonthLabel(m) })),
          ]}
        />
        <Select
          value={filters.account}
          onChange={(e) => setFilters({ account: e.target.value })}
          options={[
            { value: 'all', label: 'All Accounts' },
            ...accounts.map((acc) => ({ value: acc, label: acc })),
          ]}
        />
        <Select
          value={filters.status}
          onChange={(e) => setFilters({ status: e.target.value as any })}
          options={[
            { value: 'all', label: 'All Status' },
            { value: 'cleared', label: 'Cleared' },
            { value: 'pending', label: 'Pending' },
            { value: 'refunded', label: 'Refunded' },
            { value: 'failed', label: 'Failed' },
          ]}
        />
      </div>
      <p className="text-xs text-[var(--color-text-muted)]">
        Showing <span className="font-medium text-[var(--color-text-secondary)]">{filteredCount}</span> of{' '}
        <span className="font-medium text-[var(--color-text-secondary)]">{totalCount}</span> transactions
      </p>
    </div>
  );
}
