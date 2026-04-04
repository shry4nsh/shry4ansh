'use client';

import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useAppStore } from '@/src/store';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';
import { Select } from '@/src/components/ui/Select';
import { TRANSACTION_CATEGORIES } from '@/src/lib/types';
import type {
  Transaction,
  TransactionType,
  TransactionCategory,
  TransactionStatus,
} from '@/src/lib/types';

interface TransactionFormDrawerProps {
  open: boolean;
  onClose: () => void;
  editingTransaction?: Transaction | null;
}

interface FormData {
  amount: string;
  type: TransactionType;
  category: TransactionCategory;
  status: TransactionStatus;
  date: string;
  description: string;
  account: string;
}

interface FormErrors {
  amount?: string;
  date?: string;
  description?: string;
}

const initialFormData: FormData = {
  amount: '',
  type: 'expense',
  category: 'Food',
  status: 'pending',
  date: new Date().toISOString().split('T')[0],
  description: '',
  account: '',
};

const STATUS_OPTIONS: { value: TransactionStatus; label: string }[] = [
  { value: 'pending', label: 'Pending' },
  { value: 'cleared', label: 'Cleared' },
  { value: 'failed', label: 'Failed' },
  { value: 'refunded', label: 'Refunded' },
  { value: 'disputed', label: 'Disputed' },
];

export function TransactionFormDrawer({ open, onClose, editingTransaction }: TransactionFormDrawerProps) {
  const addTransaction = useAppStore((s) => s.addTransaction);
  const updateTransaction = useAppStore((s) => s.updateTransaction);

  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    if (editingTransaction) {
      setFormData({
        amount: String(editingTransaction.amount),
        type: editingTransaction.type,
        category: editingTransaction.category,
        status: editingTransaction.status,
        date: editingTransaction.date,
        description: editingTransaction.description,
        account: editingTransaction.account || '',
      });
    } else {
      setFormData(initialFormData);
    }
    setErrors({});
  }, [editingTransaction, open]);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsClosing(false);
      onClose();
    }, 200);
  };

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.amount || Number(formData.amount) <= 0) {
      newErrors.amount = 'Amount must be a positive number';
    }
    if (!formData.date) {
      newErrors.date = 'Date is required';
    }
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const txData = {
      amount: Number(formData.amount),
      type: formData.type,
      category: formData.category,
      date: formData.date,
      description: formData.description.trim(),
      account: formData.account.trim() || 'Savings',
      direction: (formData.type === 'income' ? 'inflow' : 'outflow') as 'inflow' | 'outflow',
      group: (formData.type === 'income' ? 'customer_payment' : 'vendor_payout') as 'customer_payment' | 'vendor_payout',
      status: formData.status,
      currency: 'INR',
    };

    if (editingTransaction) {
      updateTransaction(editingTransaction.id, txData);
    } else {
      addTransaction({
        id: `tx-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        ...txData,
      });
    }

    handleClose();
  };

  if (!open) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-black/40 ${isClosing ? 'opacity-0' : 'drawer-overlay'}`}
        onClick={handleClose}
      />

      {/* Drawer */}
      <div
        className={`
          fixed right-0 top-0 h-full z-50
          w-full sm:w-[400px]
          bg-[var(--color-surface-elevated)]
          border-l border-[var(--color-border)]
          shadow-[var(--shadow-drawer)]
          flex flex-col
          ${isClosing ? 'drawer-panel-exit' : 'drawer-panel'}
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--color-border)]">
          <h2 className="text-base font-semibold text-[var(--color-text-primary)]">
            {editingTransaction ? 'Edit Transaction' : 'Add Transaction'}
          </h2>
          <button
            onClick={handleClose}
            className="p-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 text-[var(--color-text-muted)] cursor-pointer"
            aria-label="Close drawer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
          <Input
            label="Amount (₹)"
            type="number"
            min="1"
            step="1"
            placeholder="Enter amount"
            value={formData.amount}
            onChange={(e) => setFormData((d) => ({ ...d, amount: e.target.value }))}
            error={errors.amount}
          />

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-[var(--color-text-secondary)]">Type</label>
            <div className="grid grid-cols-2 gap-2">
              {(['income', 'expense'] as TransactionType[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setFormData((d) => ({ ...d, type: t }))}
                  className={`
                    py-2 px-3 rounded-lg text-sm font-medium text-center transition-all cursor-pointer
                    ${
                      formData.type === t
                        ? t === 'income'
                          ? 'bg-[var(--color-success-50)] text-[var(--color-success-700)] border-2 border-[var(--color-success-500)] dark:bg-[var(--color-success-500)]/15 dark:text-[var(--color-success-500)]'
                          : 'bg-[var(--color-danger-50)] text-[var(--color-danger-700)] border-2 border-[var(--color-danger-500)] dark:bg-[var(--color-danger-500)]/15 dark:text-[var(--color-danger-500)]'
                        : 'bg-[var(--color-surface-secondary)] text-[var(--color-text-secondary)] border-2 border-transparent hover:border-[var(--color-border)]'
                    }
                  `}
                >
                  {t === 'income' ? '↑ Income' : '↓ Expense'}
                </button>
              ))}
            </div>
          </div>

          <Select
            label="Category"
            value={formData.category}
            onChange={(e) => setFormData((d) => ({ ...d, category: e.target.value as TransactionCategory }))}
            options={TRANSACTION_CATEGORIES.map((c) => ({ value: c, label: c }))}
          />

          <Select
            label="Status"
            value={formData.status}
            onChange={(e) => setFormData((d) => ({ ...d, status: e.target.value as TransactionStatus }))}
            options={STATUS_OPTIONS}
          />

          <Input
            label="Date"
            type="date"
            value={formData.date}
            onChange={(e) => setFormData((d) => ({ ...d, date: e.target.value }))}
            error={errors.date}
          />

          <Input
            label="Description"
            placeholder="What was this transaction for?"
            value={formData.description}
            onChange={(e) => setFormData((d) => ({ ...d, description: e.target.value }))}
            error={errors.description}
          />

          <Input
            label="Account (optional)"
            placeholder="e.g. Savings, Credit Card"
            value={formData.account}
            onChange={(e) => setFormData((d) => ({ ...d, account: e.target.value }))}
          />
        </form>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-[var(--color-border)] flex gap-3">
          <Button
            variant="secondary"
            className="flex-1 sm:flex-initial"
            onClick={handleClose}
            type="button"
          >
            Cancel
          </Button>
          <Button
            variant="primary"
            className="flex-1"
            onClick={handleSubmit}
          >
            {editingTransaction ? 'Save Changes' : 'Add Transaction'}
          </Button>
        </div>
      </div>
    </>
  );
}
