import { Navigate, Outlet } from 'react-router-dom';
import type { Role } from 'core';
import { useAuth } from './AuthContext';

export default function RequireRole({ allow }: { allow: Role[] }) {
  const { user } = useAuth();

  if (!user || !allow.includes(user.role)) {
    return <Navigate to="/customers" replace />;
  }

  return <Outlet />;
}
