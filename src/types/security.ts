export interface SecurityConfig {
  disableContextMenu: boolean;
  disableDevToolsShortcuts: boolean;
  disableReload: boolean;
  disableZoom: boolean;
  disableNavigation: boolean;
  disableDragDrop: boolean;
  disableTextSelection: boolean;
}

export type SecurityStatus = "inactive" | "active";

export interface SecurityState {
  status: SecurityStatus;
  enabledCount: number;
}
