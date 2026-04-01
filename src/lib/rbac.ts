import type { Role } from './types';

export const ROLES: Role[] = ['viewer', 'admin'];

export const ROLE_LABELS: Record<Role, string> = {
  viewer: 'Viewer',
  admin: 'Admin',
};

export const canEditTransactions = (role: Role): boolean => role === 'admin';
