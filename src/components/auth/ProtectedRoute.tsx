import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuthStore } from "../../api/authStore";
import type { Role } from "../../types";

interface ProtectedRouteProps {
  children: ReactNode;
  allowedRoles: Role[];
}

export function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const user = useAuthStore((state) => state.user);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const defaultByRole: Record<Role, string> = {
    cliente: "/catalogo",
    vendedor: "/pos",
    admin: "/admin/productos",
  };

  if (user && !allowedRoles.includes(user.role)) {
    return <Navigate to={defaultByRole[user.role]} replace />;
  }

  return <>{children}</>;
}