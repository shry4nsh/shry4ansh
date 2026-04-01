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
    <header className="h-[var(--topbar-height)] flex items-center justify-between px-4 md:px-5 bg-[var(--color-surface)] border-b border-[var(--color-border)] shrink-0">
      {/* Left: Menu + Title */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="md:hidden p-1.5 rounded-md hover:bg-[var(--color-surface-secondary)] text-[var(--color-text-secondary)] cursor-pointer transition-colors"
          aria-label="Open menu"
        >
          <Menu size={18} />
        </button>
        <h1 className="text-[17px] font-semibold text-[var(--color-text-primary)] tracking-tight">
          {title}
        </h1>
      </div>

      {/* Right: Controls */}
      <div className="flex items-center gap-1.5">
        <RoleSwitcher />

        {/* Dark mode toggle */}
        <button
          onClick={toggleDarkMode}
          className="p-2 rounded-md hover:bg-[var(--color-surface-secondary)] text-[var(--color-text-muted)] transition-colors duration-100 cursor-pointer"
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {darkMode ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        {/* User avatar */}
        <div className="w-7 h-7 rounded-full bg-[var(--color-gray-800)] dark:bg-[var(--color-gray-200)] flex items-center justify-center ml-1">
          <User size={14} className="text-[var(--color-text-inverse)] dark:text-[var(--color-gray-900)]" />
        </div>
      </div>
    </header>
  );
}
