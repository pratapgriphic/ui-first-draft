import type { SecurityConfig } from "../types/security";

export const SECURITY_CONFIG: SecurityConfig = {
  disableContextMenu: true,
  disableDevToolsShortcuts: true,
  disableReload: true,
  disableZoom: true,
  disableNavigation: true,
  disableDragDrop: true,
  disableTextSelection: false,
};

export const SECURITY_STATUS_LABEL = "Interview Security Active" as const;
