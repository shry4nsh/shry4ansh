import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  interactive?: boolean;
  noPadding?: boolean;
}

export function Card({ children, className = '', interactive = false, noPadding = false }: CardProps) {
  return (
    <div
      className={`
        rounded-[var(--radius-card)]
        bg-[var(--color-surface-elevated)]
        border border-[var(--color-border)]
        transition-theme
        ${interactive ? 'card-interactive cursor-pointer' : ''}
        ${noPadding ? '' : 'p-5'}
        ${className}
      `}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`flex items-center justify-between mb-4 ${className}`}>
      {children}
    </div>
  );
}

export function CardTitle({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <h3 className={`text-[13px] font-medium text-[var(--color-text-secondary)] uppercase tracking-wider ${className}`}>
      {children}
    </h3>
  );
}
