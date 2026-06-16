import { Navigate, useLocation } from "react-router-dom";
import type { ReactNode } from "react";
import { ROUTES, type RoutePath } from "../constants/routes";
import { useAuthStore } from "../stores/auth-store";

interface RouteGuardProps {
  children: ReactNode;
  requiresAuth?: boolean;
}

export function RouteGuard({
  children,
  requiresAuth = false,
}: RouteGuardProps) {
  const location = useLocation();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  const guards: { condition: boolean; redirect: RoutePath }[] = [
    { condition: requiresAuth && !isAuthenticated, redirect: ROUTES.LOGIN },
  ];

  for (const guard of guards) {
    if (guard.condition && guard.redirect !== location.pathname) {
      return <Navigate to={guard.redirect} state={{ from: location }} replace />;
    }
  }

  return <>{children}</>;
}
