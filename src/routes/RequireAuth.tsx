import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import type { UserRole } from '../types';

// Blocks a route when the user is not signed in, or (optionally) does not
// have the required role. Phase 4: swap the data source for a Sanctum-
// verified session; the guard logic stays the same.
export function RequireAuth({
  role,
  children,
}: {
  role?: UserRole;
  children: React.ReactNode;
}) {
  const { user, isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }
  if (role && user && user.role !== role) {
    const home =
      user.role === 'owner'
        ? '/owner/dashboard'
        : user.role === 'admin'
          ? '/admin/dashboard'
          : '/dashboard';
    return <Navigate to={home} replace />;
  }
  return <>{children}</>;
}
