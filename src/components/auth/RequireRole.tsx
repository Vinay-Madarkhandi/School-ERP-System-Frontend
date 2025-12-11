'use client';

import { useAuthStore } from '@/lib/auth/auth-store';
import { hasRole, Role } from '@/lib/auth/permissions';

interface RequireRoleProps {
  children: React.ReactNode;
  allowedRoles: Role[];
  fallback?: React.ReactNode;
}

export function RequireRole({ children, allowedRoles, fallback = null }: RequireRoleProps) {
  const { user } = useAuthStore();

  if (!user || !hasRole(user.role, allowedRoles)) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}
