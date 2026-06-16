import type { ScanResult } from "./scan";

export type InterviewStatus =
  | "not_started"
  | "ready"
  | "active"
  | "completed";

export interface InterviewState {
  status: InterviewStatus;
  scanResult: ScanResult | null;
  startTime: string | null;
  elapsedSeconds: number;
  durationSeconds: number;
}

export interface MonitoringEvent {
  timestamp: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  category: MonitoringCategory;
}

export type MonitoringCategory =
  | "display"
  | "environment"
  | "security"
  | "virtualization";

export interface MonitoringStatus {
  category: MonitoringCategory;
  label: string;
  isActive: boolean;
  events: MonitoringEvent[];
}
