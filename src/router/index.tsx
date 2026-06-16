import { createBrowserRouter, Navigate } from "react-router-dom";
import { RouteGuard } from "./RouteGuard";
import { AppShell } from "../components/layout/AppShell";
import { ROUTES } from "../constants/routes";

import { SplashPage } from "../pages/SplashPage";
import { WelcomePage } from "../pages/WelcomePage";
import { RequirementsPage } from "../pages/RequirementsPage";
import { LoginPage } from "../pages/LoginPage";
import { DashboardPage } from "../pages/DashboardPage";
import { ScanPage } from "../pages/ScanPage";
import { ScanResultsPage } from "../pages/ScanResultsPage";
import { ReadyPage } from "../pages/ReadyPage";
import { InterviewPage } from "../pages/InterviewPage";
import { CompletePage } from "../pages/CompletePage";

export const router = createBrowserRouter([
  {
    path: ROUTES.SPLASH,
    element: (
      <AppShell>
        <SplashPage />
      </AppShell>
    ),
  },
  {
    path: ROUTES.WELCOME,
    element: (
      <AppShell>
        <RouteGuard>
          <WelcomePage />
        </RouteGuard>
      </AppShell>
    ),
  },
  {
    path: ROUTES.REQUIREMENTS,
    element: (
      <AppShell>
        <RouteGuard>
          <RequirementsPage />
        </RouteGuard>
      </AppShell>
    ),
  },
  {
    path: ROUTES.LOGIN,
    element: (
      <AppShell>
        <RouteGuard>
          <LoginPage />
        </RouteGuard>
      </AppShell>
    ),
  },
  {
    path: ROUTES.DASHBOARD,
    element: (
      <AppShell>
        <RouteGuard requiresAuth>
          <DashboardPage />
        </RouteGuard>
      </AppShell>
    ),
  },
  {
    path: ROUTES.SCAN,
    element: (
      <AppShell>
        <RouteGuard requiresAuth>
          <ScanPage />
        </RouteGuard>
      </AppShell>
    ),
  },
  {
    path: ROUTES.SCAN_RESULTS,
    element: (
      <AppShell>
        <RouteGuard requiresAuth>
          <ScanResultsPage />
        </RouteGuard>
      </AppShell>
    ),
  },
  {
    path: ROUTES.READY,
    element: (
      <AppShell>
        <RouteGuard requiresAuth>
          <ReadyPage />
        </RouteGuard>
      </AppShell>
    ),
  },
  {
    path: ROUTES.INTERVIEW,
    element: (
      <AppShell>
        <RouteGuard requiresAuth>
          <InterviewPage />
        </RouteGuard>
      </AppShell>
    ),
  },
  {
    path: ROUTES.COMPLETE,
    element: (
      <AppShell>
        <CompletePage />
      </AppShell>
    ),
  },
  {
    path: "/",
    element: <Navigate to={ROUTES.SPLASH} replace />,
  },
  {
    path: "*",
    element: <Navigate to={ROUTES.SPLASH} replace />,
  },
]);
