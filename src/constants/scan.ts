import type { ScanStage, ScanStageInfo } from "../types/scan";

export const SCAN_STAGES: ScanStageInfo[] = [
  {
    id: "initializing",
    label: "Initializing Scan",
    description: "Preparing security scan modules",
  },
  {
    id: "detecting_displays",
    label: "Detecting Displays",
    description: "Checking connected display configurations",
  },
  {
    id: "scanning_virtualization",
    label: "Scanning Virtualization",
    description: "Detecting virtual machine environments",
  },
  {
    id: "checking_remote_desktop",
    label: "Checking Remote Desktop Tools",
    description: "Scanning for remote desktop applications",
  },
  {
    id: "checking_screen_sharing",
    label: "Checking Screen Sharing Applications",
    description: "Detecting screen sharing software",
  },
  {
    id: "validating_environment",
    label: "Validating Environment",
    description: "Performing comprehensive environment validation",
  },
  {
    id: "finalizing",
    label: "Finalizing Report",
    description: "Compiling scan results and recommendations",
  },
] as const;

export const SCAN_STAGE_ORDER: ScanStage[] = SCAN_STAGES.map((s) => s.id);

export const STAGE_DURATION_MS = 1200;
export const ACTIVITY_INTERVAL_MS = 600;
export const MAX_ACTIVITY_EVENTS = 100;
