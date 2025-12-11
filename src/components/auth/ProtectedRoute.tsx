'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/auth/auth-store';
import { hasRole, Role } from '@/lib/auth/permissions';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: Role[];
  requireAuth?: boolean;
}

export function ProtectedRoute({
  children,
  allowedRoles,
  requireAuth = true,
}: ProtectedRouteProps) {
  const router = useRouter();
  const { isAuthenticated, user } = useAuthStore();

  useEffect(() => {
    if (requireAuth && !isAuthenticated) {
      router.push('/login');
      return;
    }

    if (allowedRoles && user && !hasRole(user.role, allowedRoles)) {
      router.push('/unauthorized');
      return;
    }
  }, [isAuthenticated, user, allowedRoles, requireAuth, router]);

  if (requireAuth && !isAuthenticated) {
    return null;
  }

  if (allowedRoles && user && !hasRole(user.role, allowedRoles)) {
    return null;
  }

  return <>{children}</>;
}
