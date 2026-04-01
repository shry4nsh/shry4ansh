import React from 'react';

type BadgeVariant = 'success' | 'danger' | 'warning' | 'muted' | 'primary' | 'default';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  success: 'bg-[var(--color-success-50)] text-[var(--color-success-700)] dark:bg-[var(--color-success-500)]/15 dark:text-[var(--color-success-500)]',
  danger: 'bg-[var(--color-danger-50)] text-[var(--color-danger-700)] dark:bg-[var(--color-danger-500)]/15 dark:text-[var(--color-danger-500)]',
  warning: 'bg-[var(--color-warning-50)] text-amber-700 dark:bg-amber-500/15 dark:text-amber-400',
  muted: 'bg-slate-100 text-slate-600 dark:bg-slate-700/50 dark:text-slate-400',
  primary: 'bg-[var(--color-primary-50)] text-[var(--color-primary-700)] dark:bg-[var(--color-primary-500)]/15 dark:text-[var(--color-primary-400)]',
  default: 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300',
};

export function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  return (
    <span
      className={`
        inline-flex items-center gap-1
        px-2.5 py-0.5
        rounded-[var(--radius-badge)]
        text-xs font-medium
        transition-theme
        ${variantStyles[variant]}
        ${className}
      `}
    >
      {children}
    </span>
  );
}
