'use client';

import type { TransactionStatus, Transaction, TransactionGroup } from '@/src/lib/types';
import { formatCurrency } from '@/src/lib/mockData';

/**
 * StatusChips – Row of status filter pills with counts.
 *
 * Mirrors the "All / Cancelled / Ready For Pickup / In Transit …" row
 * from the reference. Chips show the count of transactions in each status
 * within the currently selected group.
 *
 * Each chip also shows total amount as small secondary text.
 */

interface StatusChip {
  key: TransactionStatus | 'all';
  label: string;
}

const STATUS_CHIPS: StatusChip[] = [
  { key: 'all', label: 'All' },
  { key: 'cleared', label: 'Cleared' },
  { key: 'pending', label: 'Pending' },
  { key: 'failed', label: 'Failed' },
  { key: 'refunded', label: 'Refunded' },
  { key: 'disputed', label: 'Disputed' },
];

interface StatusChipsProps {
  group: TransactionGroup | 'all';
  activeStatus: TransactionStatus | 'all';
  onStatusChange: (status: TransactionStatus | 'all') => void;
  transactions: Transaction[];
}

/**
 * getCountsByStatus – count + amount per status within a group.
 * Extracted as a pure helper so it can be reused / tested.
 */
export function getCountsByStatus(
  transactions: Transaction[],
  group: TransactionGroup | 'all'
): Record<string, { count: number; amount: number }> {
  const scoped =
    group === 'all'
      ? transactions
      : transactions.filter((tx) => tx.group === group);

  const result: Record<string, { count: number; amount: number }> = {
    all: { count: scoped.length, amount: scoped.reduce((s, tx) => s + tx.amount, 0) },
  };

  for (const chip of STATUS_CHIPS) {
    if (chip.key === 'all') continue;
    const matching = scoped.filter((tx) => tx.status === chip.key);
    result[chip.key] = {
      count: matching.length,
      amount: matching.reduce((s, tx) => s + tx.amount, 0),
    };
  }

  return result;
}

export function StatusChips({ group, activeStatus, onStatusChange, transactions }: StatusChipsProps) {
  const counts = getCountsByStatus(transactions, group);

  return (
    <div className="flex items-center gap-1 px-4 py-3 overflow-x-auto">
      {STATUS_CHIPS.map((chip) => {
        const isActive = activeStatus === chip.key;
        const { count, amount } = counts[chip.key] || { count: 0, amount: 0 };

        return (
          <button
            key={chip.key}
            onClick={() => onStatusChange(chip.key)}
            className={`
              flex flex-col items-center min-w-[80px] px-4 py-2 rounded-lg text-center
              transition-all duration-150 cursor-pointer border
              ${
                isActive
                  ? 'bg-[#16a34a]/8 border-[#16a34a]/30 dark:bg-[#22c55e]/10 dark:border-[#22c55e]/25'
                  : 'bg-transparent border-transparent hover:bg-[var(--color-surface-secondary)] hover:border-[var(--color-border)]'
              }
            `}
          >
            <span
              className={`text-[12px] font-medium ${
                isActive
                  ? 'text-[#16a34a] dark:text-[#22c55e]'
                  : 'text-[var(--color-text-muted)]'
              }`}
            >
              {chip.label}
            </span>
            <span
              className={`text-[18px] font-bold leading-tight ${
                isActive
                  ? 'text-[#16a34a] dark:text-[#22c55e]'
                  : 'text-[var(--color-text-primary)]'
              }`}
            >
              {count}
            </span>
            {count > 0 && (
              <span className="text-[10px] text-[var(--color-text-muted)] mt-0.5 whitespace-nowrap">
                {formatCurrency(amount)}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
