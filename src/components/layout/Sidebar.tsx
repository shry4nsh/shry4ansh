'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, ArrowLeftRight, X, TrendingUp } from 'lucide-react';

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/transactions', label: 'Transactions', icon: ArrowLeftRight },
];

export function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={`
        fixed md:static inset-y-0 left-0 z-40
        w-[var(--sidebar-width)]
        bg-[var(--color-surface)]
        border-r border-[var(--color-border)]
        flex flex-col
        transition-transform duration-200 ease-in-out
        ${open ? 'translate-x-0' : '-translate-x-full'}
        md:translate-x-0
      `}
    >
      {/* Logo */}
      <div className="flex items-center justify-between h-[var(--topbar-height)] px-4 border-b border-[var(--color-border)]">
        <Link href="/" className="flex items-center gap-2 group" onClick={onClose}>
          <div className="w-7 h-7 rounded-md bg-[var(--color-text-primary)] flex items-center justify-center group-hover:opacity-80 transition-opacity">
            <TrendingUp size={15} className="text-[var(--color-text-inverse)]" />
          </div>
          <span className="text-[15px] font-semibold text-[var(--color-text-primary)] tracking-tight">
            Zorvyn<span className="text-[var(--color-primary-500)]">Fi</span>
          </span>
        </Link>
        <button
          onClick={onClose}
          className="md:hidden p-1 rounded-md hover:bg-[var(--color-surface-secondary)] text-[var(--color-text-muted)] cursor-pointer transition-colors"
          aria-label="Close sidebar"
        >
          <X size={16} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-2 space-y-0.5">
        <p className="px-3 pt-2 pb-1.5 text-[10px] font-medium uppercase tracking-widest text-[var(--color-text-muted)]">
          Menu
        </p>
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={`
                flex items-center gap-2.5 px-3 py-2 rounded-md text-[13px] font-medium
                transition-colors duration-100
                ${
                  isActive
                    ? 'bg-[var(--color-surface-secondary)] text-[var(--color-text-primary)]'
                    : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-secondary)]'
                }
              `}
            >
              <item.icon size={16} strokeWidth={isActive ? 2 : 1.5} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-[var(--color-border)]">
        <p className="text-[10px] text-[var(--color-text-muted)] text-center font-mono">
          v0.1.0
        </p>
      </div>
    </aside>
  );
}
