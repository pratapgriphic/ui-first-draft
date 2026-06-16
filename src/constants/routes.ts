export const ROUTES = {
  SPLASH: "/splash",
  WELCOME: "/welcome",
  REQUIREMENTS: "/requirements",
  LOGIN: "/login",
  DASHBOARD: "/dashboard",
  SCAN: "/scan",
  SCAN_RESULTS: "/scan-results",
  READY: "/ready",
  INTERVIEW: "/interview",
  COMPLETE: "/complete",
} as const;

export type RoutePath = (typeof ROUTES)[keyof typeof ROUTES];
