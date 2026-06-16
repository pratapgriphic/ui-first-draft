import type { ApiResponse } from "../types/common";
import { tauriService } from "./tauri-service";
import { formatTimestamp } from "../utils/format";
import { generateMonitoringEvent } from "../constants/mock-data";
import type { MonitoringEvent } from "../types/interview";

type InterviewCallback = {
  onMonitoringEvent: (event: MonitoringEvent) => void;
  onComplete: () => void;
  onError: (error: string) => void;
};

let monitoringInterval: ReturnType<typeof setInterval> | null = null;

export const interviewService = {
  async startInterview(): Promise<ApiResponse<void>> {
    return tauriService.invoke("start_interview", {});
  },

  startMonitoringFeed(callbacks: Pick<InterviewCallback, "onMonitoringEvent">): void {
    if (monitoringInterval) return;

    monitoringInterval = setInterval(() => {
      const event = generateMonitoringEvent();
      event.timestamp = formatTimestamp(new Date());
      callbacks.onMonitoringEvent(event);
    }, 7000);
  },

  stopMonitoringFeed(): void {
    if (monitoringInterval) {
      clearInterval(monitoringInterval);
      monitoringInterval = null;
    }
  },

  async endInterview(): Promise<ApiResponse<void>> {
    interviewService.stopMonitoringFeed();
    return tauriService.invoke("end_interview");
  },
};
