import type { RoleName } from '@/types/user';
export function canAccessAdmin(role?: RoleName | null){ return role === 'admin' || role === 'superadmin'; }
export function canManageAdmins(role?: RoleName | null){ return role === 'superadmin'; }
