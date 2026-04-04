'use client';

import { useEffect } from 'react';
import { useAppStore } from './index';
import type { Transaction, Role } from '@/src/lib/types';

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const _setHasHydrated = useAppStore((s) => s._setHasHydrated);

  useEffect(() => {
    // Hydrate from localStorage
    try {
      const savedRole = localStorage.getItem('finance-role') as Role | null;
      if (savedRole === 'viewer' || savedRole === 'admin') {
        useAppStore.setState({ role: savedRole });
      }

      const savedTransactions = localStorage.getItem('finance-transactions');
      // Persistence disabled to allow full dataset from JSON to load
      // if (savedTransactions) {
      //   const parsed: Transaction[] = JSON.parse(savedTransactions);
      //   if (Array.isArray(parsed) && parsed.length > 0) {
      //     useAppStore.setState({ transactions: parsed });
      //   }
      // }

      const savedDarkMode = localStorage.getItem('finance-darkMode');
      if (savedDarkMode === 'false') {
        useAppStore.setState({ darkMode: false });
        document.documentElement.classList.remove('dark');
      } else {
        // Default to dark mode (Vercel/Geist: dark-first for developer tools)
        useAppStore.setState({ darkMode: true });
        document.documentElement.classList.add('dark');
      }
    } catch {
      // Ignore parse errors
    }

    _setHasHydrated(true);
  }, [_setHasHydrated]);

  return <>{children}</>;
}
