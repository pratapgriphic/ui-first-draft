export const INTERVIEW_DURATION_SECONDS = 3 * 60 * 60; // 3 hours
export const MONITORING_FEED_INTERVAL_MS = 7000;
export const MONITORING_EVENT_TYPES = [
  "Environment validated",
  "Display check passed",
  "Security heartbeat received",
  "Monitoring active",
  "System integrity verified",
  "Process scan completed",
  "Network check passed",
] as const;
