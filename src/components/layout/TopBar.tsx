'use client';

import { usePathname } from 'next/navigation';
import { Menu, Sun, Moon, User } from 'lucide-react';
import { useAppStore } from '@/src/store';
import { RoleSwitcher } from '@/src/features/roles/components/RoleSwitcher';

interface TopBarProps {
  onMenuClick: () => void;
}

const pageTitles: Record<string, string> = {
  '/': 'Dashboard',
  '/transactions': 'Transactions',
};

export function TopBar({ onMenuClick }: TopBarProps) {
  const pathname = usePathname();
  const darkMode = useAppStore((s) => s.darkMode);
  const toggleDarkMode = useAppStore((s) => s.toggleDarkMode);

  const title = pageTitles[pathname] || 'Dashboard';

  return (
    <header className="h-[var(--topbar-height)] flex items-center justify-between px-4 md:px-6 bg-[var(--color-surface-elevated)] border-b border-[var(--color-border)] shrink-0">
      {/* Left: Menu + Title */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="md:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-[var(--color-text-secondary)] cursor-pointer"
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>
        <h1 className="text-lg font-semibold text-[var(--color-text-primary)]">
          {title}
        </h1>
      </div>

      {/* Right: Controls */}
      <div className="flex items-center gap-2">
        <RoleSwitcher />

        {/* Dark mode toggle */}
        <button
          onClick={toggleDarkMode}
          className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-[var(--color-text-secondary)] transition-colors cursor-pointer"
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* User avatar */}
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--color-primary-400)] to-[var(--color-primary-600)] flex items-center justify-center text-white ml-1">
          <User size={16} />
        </div>
      </div>
    </header>
  );
}
