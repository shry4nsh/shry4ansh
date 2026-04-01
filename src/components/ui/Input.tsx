import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

export function Input({ label, error, icon, className = '', ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-[14px] font-medium text-[var(--color-text-secondary)]">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]">
            {icon}
          </div>
        )}
        <input
          className={`
            w-full
            px-3 py-2
            ${icon ? 'pl-9' : ''}
            rounded-[var(--radius-input)]
            bg-[var(--color-surface)]
            border border-[var(--color-border)]
            text-[15px] text-[var(--color-text-primary)]
            placeholder:text-[var(--color-text-muted)]
            transition-colors duration-100
            focus:outline-none focus:ring-2 focus:ring-[var(--color-primary-500)]/20 focus:border-[var(--color-primary-500)]
            ${error ? 'border-[var(--color-danger-500)] focus:ring-[var(--color-danger-500)]/20' : ''}
            ${className}
          `}
          {...props}
        />
      </div>
      {error && (
        <p className="text-[13px] text-[var(--color-danger-500)]">{error}</p>
      )}
    </div>
  );
}
