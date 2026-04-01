import React from 'react';

type BadgeVariant = 'success' | 'danger' | 'warning' | 'muted' | 'primary' | 'default';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  success: 'bg-[#00DC82]/10 text-[#00DC82] dark:bg-[#00DC82]/10 dark:text-[#00DC82]',
  danger: 'bg-[#EE0000]/10 text-[#EE0000] dark:bg-[#EE0000]/10 dark:text-[#FF4444]',
  warning: 'bg-[#F5A623]/10 text-[#C87D0A] dark:bg-[#F5A623]/10 dark:text-[#F5A623]',
  muted: 'bg-[var(--color-surface-secondary)] text-[var(--color-text-secondary)] border border-[var(--color-border)]',
  primary: 'bg-[#0070F3]/10 text-[#0070F3] dark:bg-[#0070F3]/15 dark:text-[#3291FF]',
  default: 'bg-[var(--color-surface-secondary)] text-[var(--color-text-secondary)] border border-[var(--color-border)]',
};

export function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  return (
    <span
      className={`
        inline-flex items-center gap-1
        px-2.5 py-0.5
        rounded-[var(--radius-badge)]
        text-[13px] font-medium
        ${variantStyles[variant]}
        ${className}
      `}
    >
      {children}
    </span>
  );
}
