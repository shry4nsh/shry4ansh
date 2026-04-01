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
        shadow-[var(--shadow-card)]
        transition-theme
        ${interactive ? 'card-interactive cursor-pointer' : ''}
        ${noPadding ? '' : 'p-6'}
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
    <h3 className={`text-sm font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider ${className}`}>
      {children}
    </h3>
  );
}
