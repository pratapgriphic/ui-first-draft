export type ScanStage =
  | "initializing"
  | "detecting_displays"
  | "scanning_virtualization"
  | "checking_remote_desktop"
  | "checking_screen_sharing"
  | "validating_environment"
  | "finalizing";

export interface ScanStageInfo {
  id: ScanStage;
  label: string;
  description: string;
}

export interface ScanProgress {
  stage: ScanStage;
  progress: number;
  stagesCompleted: ScanStage[];
}

export interface ScanIssue {
  severity: "critical" | "warning" | "info";
  title: string;
  description: string;
  suggestedFix: string;
}

export interface ScanResult {
  passed: boolean;
  score: number;
  issues: ScanIssue[];
  checksPassed: number;
  checksTotal: number;
  completedAt: string;
}

export interface ScanActivityEvent {
  timestamp: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
}

export interface ScanState {
  isScanning: boolean;
  isComplete: boolean;
  progress: ScanProgress | null;
  result: ScanResult | null;
  activity: ScanActivityEvent[];
}
