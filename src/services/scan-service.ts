import type {
  ScanStage,
  ScanProgress,
  ScanResult,
  ScanActivityEvent,
} from "../types/scan";
import { SCAN_STAGE_ORDER, STAGE_DURATION_MS, ACTIVITY_INTERVAL_MS } from "../constants/scan";
import { MOCK_SCAN_ACTIVITY, MOCK_SCAN_ISSUES } from "../constants/mock-data";
import { formatTimestamp } from "../utils/format";
import { tauriService } from "./tauri-service";

type ScanCallback = {
  onProgress: (progress: ScanProgress) => void;
  onActivity: (event: ScanActivityEvent) => void;
  onComplete: (result: ScanResult) => void;
  onError: (error: string) => void;
};

function createActivityEvent(message: string, type: ScanActivityEvent["type"]): ScanActivityEvent {
  return {
    timestamp: formatTimestamp(new Date()),
    message,
    type,
  };
}

export const scanService = {
  async startScan(callbacks: ScanCallback): Promise<void> {
    const stagesCompleted: ScanStage[] = [];

    try {
      const tauriResponse = await tauriService.invoke("start_scan", {});

      if (!tauriResponse.success) {
        callbacks.onError("Failed to start scan");
        return;
      }

      for (let i = 0; i < SCAN_STAGE_ORDER.length; i++) {
        const stage = SCAN_STAGE_ORDER[i];
        const progress = ((i + 1) / SCAN_STAGE_ORDER.length) * 100;

        await new Promise((r) => setTimeout(r, STAGE_DURATION_MS));

        stagesCompleted.push(stage);

        callbacks.onProgress({
          stage,
          progress: Math.round(progress),
          stagesCompleted: [...stagesCompleted],
        });

        const activityForStage = MOCK_SCAN_ACTIVITY.filter(
          (_, idx) => idx >= i * 2 && idx < (i + 1) * 2
        );

        for (const activity of activityForStage) {
          await new Promise((r) => setTimeout(r, ACTIVITY_INTERVAL_MS));
          callbacks.onActivity(
            createActivityEvent(activity.message, activity.type)
          );
        }
      }

      const now = formatTimestamp(new Date());

      const result: ScanResult = {
        passed: true,
        score: 94,
        issues: [],
        checksPassed: 12,
        checksTotal: 12,
        completedAt: now,
      };

      callbacks.onActivity(
        createActivityEvent("Scan completed successfully", "success")
      );
      callbacks.onComplete(result);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Scan failed";
      callbacks.onError(message);
    }
  },

  async getScanStatus(): Promise<ScanProgress | null> {
    const response = await tauriService.invoke<ScanProgress>("get_scan_status");
    return response.success ? response.data : null;
  },

  getMockFailedResult(): ScanResult {
    const now = formatTimestamp(new Date());
    const passedCount = 9;
    return {
      passed: false,
      score: 64,
      issues: MOCK_SCAN_ISSUES,
      checksPassed: passedCount,
      checksTotal: passedCount + MOCK_SCAN_ISSUES.length,
      completedAt: now,
    };
  },
};
