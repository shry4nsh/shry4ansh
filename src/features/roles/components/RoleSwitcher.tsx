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
      <Shield size={13} className="text-[var(--color-text-muted)] hidden sm:block" />
      <select
        id="role-switcher"
        value={role}
        onChange={(e) => setRole(e.target.value as Role)}
        className="
          text-[14px] font-medium
          px-2.5 py-1.5
          min-w-[80px]
          rounded-md
          bg-[var(--color-surface)]
          border border-[var(--color-border)]
          text-[var(--color-text-primary)]
          focus:outline-none focus:ring-2 focus:ring-[var(--color-primary-500)]/20
          cursor-pointer
          appearance-none
          pr-6
          bg-[url(&quot;data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 24 24' fill='none' stroke='%23737373' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E&quot;)]
          bg-[length:10px_10px]
          bg-[position:right_0.4rem_center]
          bg-no-repeat
          transition-colors duration-100
        "
        aria-label="Switch role"
      >
        {ROLES.map((r) => (
          <option key={r} value={r} className="py-1.5 px-2">
            {ROLE_LABELS[r]}
          </option>
        ))}
      </select>
    </div>
  );
}
