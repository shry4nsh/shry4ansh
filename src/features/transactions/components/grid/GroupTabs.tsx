'use client';

import type { TransactionGroup, Transaction } from '@/src/lib/types';

/**
 * GroupTabs – Top-level tab bar for grouping transactions.
 *
 * Maps to the "Forward / Reverse / B2B" tabs in the reference shipments UI.
 * Each tab filters the full dataset by Transaction.group.
 *
 * To plug in a real API later, replace the `transactions` prop with
 * server-fetched data and compute counts on the server.
 */

interface Tab {
  key: TransactionGroup | 'all';
  label: string;
}

const TABS: Tab[] = [
  { key: 'all', label: 'All' },
  { key: 'customer_payment', label: 'Customer Payments' },
  { key: 'vendor_payout', label: 'Vendor Payouts' },
  { key: 'adjustment', label: 'Adjustments & Refunds' },
];

interface GroupTabsProps {
  activeGroup: TransactionGroup | 'all';
  onGroupChange: (group: TransactionGroup | 'all') => void;
  transactions: Transaction[];
}

export function GroupTabs({ activeGroup, onGroupChange, transactions }: GroupTabsProps) {
  function getCount(key: TransactionGroup | 'all'): number {
    if (key === 'all') return transactions.length;
    return transactions.filter((tx) => tx.group === key).length;
  }

  return (
    <div className="flex items-end border-b border-[var(--color-border)]">
      {TABS.map((tab) => {
        const isActive = activeGroup === tab.key;
        const count = getCount(tab.key);
        return (
          <button
            key={tab.key}
            onClick={() => onGroupChange(tab.key)}
            className={`
              relative px-5 py-3 text-[13px] font-semibold whitespace-nowrap
              transition-colors cursor-pointer
              ${
                isActive
                  ? 'text-[#16a34a] dark:text-[#22c55e]'
                  : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]'
              }
            `}
          >
            {tab.label}
            <span
              className={`ml-1.5 text-[12px] font-bold ${
                isActive
                  ? 'text-[#16a34a] dark:text-[#22c55e]'
                  : 'text-[var(--color-text-muted)]'
              }`}
            >
              ({count})
            </span>

            {/* Active underline — green accent like the reference */}
            {isActive && (
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#16a34a] dark:bg-[#22c55e] rounded-t-full" />
            )}
          </button>
        );
      })}
    </div>
  );
}
