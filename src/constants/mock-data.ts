import type { ScanIssue, ScanActivityEvent, MonitoringEvent } from "../types";

export const MOCK_SCAN_ACTIVITY: ScanActivityEvent[] = [
  { timestamp: "", message: "Initializing security scan modules...", type: "info" },
  { timestamp: "", message: "Enumerating connected display devices...", type: "info" },
  { timestamp: "", message: "Display configuration validated", type: "success" },
  { timestamp: "", message: "Scanning for virtual machine artifacts...", type: "info" },
  { timestamp: "", message: "No virtualization detected", type: "success" },
  { timestamp: "", message: "Checking for remote desktop services...", type: "info" },
  { timestamp: "", message: "No remote desktop tools found", type: "success" },
  { timestamp: "", message: "Scanning for screen sharing applications...", type: "info" },
  { timestamp: "", message: "No screen sharing software detected", type: "success" },
  { timestamp: "", message: "Validating system environment...", type: "info" },
  { timestamp: "", message: "Environment integrity verified", type: "success" },
  { timestamp: "", message: "Generating security report...", type: "info" },
  { timestamp: "", message: "Scan completed successfully", type: "success" },
];

export const MOCK_SCAN_ISSUES: ScanIssue[] = [
  {
    severity: "critical",
    title: "Multiple Displays Detected",
    description:
      "2 active displays were detected. Only one monitor is permitted during the interview.",
    suggestedFix:
      "Please disconnect any additional monitors and restart the scan.",
  },
  {
    severity: "critical",
    title: "Virtualization Detected",
    description:
      "A virtual machine environment was detected. Interviews must run on native hardware.",
    suggestedFix:
      "Please restart your computer into your native operating system and try again.",
  },
  {
    severity: "warning",
    title: "Screen Sharing Software Found",
    description:
      "An application capable of screen sharing was detected on your system.",
    suggestedFix:
      "Please close any screen sharing applications (Zoom, Slack, Teams, etc.) before proceeding.",
  },
];

export function generateMonitoringEvent(): MonitoringEvent {
  const types: MonitoringEvent["type"][] = ["info", "success", "warning", "error"];
  const categories: MonitoringEvent["category"][] = [
    "display",
    "environment",
    "security",
    "virtualization",
  ];
  const messages: Record<MonitoringEvent["category"], string[]> = {
    display: [
      "Display configuration verified",
      "Monitor count unchanged",
      "Display check passed",
      "External display disconnected",
    ],
    environment: [
      "Environment validated",
      "System integrity verified",
      "Process scan completed",
      "Environment check passed",
    ],
    security: [
      "Security heartbeat received",
      "Heartbeat acknowledged",
      "Security module active",
      "Monitoring active",
    ],
    virtualization: [
      "No VM activity detected",
      "Virtualization check passed",
      "Hypervisor services not found",
      "Bare-metal environment confirmed",
    ],
  };

  const category = categories[Math.floor(Math.random() * categories.length)];
  const typeWeights = [0.6, 0.25, 0.1, 0.05];
  const rand = Math.random();
  let typeIdx = 0;
  let cumulative = 0;
  for (let i = 0; i < typeWeights.length; i++) {
    cumulative += typeWeights[i];
    if (rand <= cumulative) {
      typeIdx = i;
      break;
    }
  }
  const type = types[typeIdx] as MonitoringEvent["type"];
  const messagesForCategory = messages[category];
  const message =
    messagesForCategory[Math.floor(Math.random() * messagesForCategory.length)];

  return {
    timestamp: "",
    message,
    type,
    category,
  };
}
