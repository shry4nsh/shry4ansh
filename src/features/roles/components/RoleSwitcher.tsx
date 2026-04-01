'use client';

import { useAppStore } from '@/src/store';
import { ROLES, ROLE_LABELS } from '@/src/lib/rbac';
import { Shield } from 'lucide-react';
import type { Role } from '@/src/lib/types';

export function RoleSwitcher() {
  const role = useAppStore((s) => s.role);
  const setRole = useAppStore((s) => s.setRole);

  return (
    <div className="flex items-center gap-1.5">
      <Shield size={14} className="text-[var(--color-text-muted)] hidden sm:block" />
      <select
        id="role-switcher"
        value={role}
        onChange={(e) => setRole(e.target.value as Role)}
        className="
          text-xs font-medium
          px-3 py-2
          min-w-[90px]
          rounded-lg
          bg-[var(--color-surface-secondary)]
          border border-[var(--color-border)]
          text-[var(--color-text-primary)]
          focus:outline-none focus:ring-2 focus:ring-[var(--color-primary-500)]/30
          cursor-pointer
          appearance-none
          pr-7
          bg-[url(&quot;data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E&quot;)]
          bg-[length:12px_12px]
          bg-[position:right_0.5rem_center]
          bg-no-repeat
        "
        aria-label="Switch role"
      >
        {ROLES.map((r) => (
          <option key={r} value={r} className="py-2 px-3">
            {ROLE_LABELS[r]}
          </option>
        ))}
      </select>
    </div>
  );
}
