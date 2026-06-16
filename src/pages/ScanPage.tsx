import { useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { ProgressRing } from "../components/shared/ProgressRing";
import { Button } from "../components/shared/Button";
import { Card, CardContent } from "../components/shared/Card";
import { ScanProgress } from "../features/scan/ScanProgress";
import { ActivityFeed } from "../components/shared/ActivityFeed";
import { ROUTES } from "../constants/routes";
import { SCAN } from "../constants/text";
import { useScanStore } from "../stores/scan-store";
import { scanService } from "../services/scan-service";
import type { ScanStage, ScanActivityEvent } from "../types/scan";

let activityIdCounter = 0;

export function ScanPage() {
  const navigate = useNavigate();
  const {
    isScanning,
    isComplete,
    progress,
    result,
    activity,
    startScan,
    updateProgress,
    addActivity,
    completeScan,
  } = useScanStore();

  const hasStartedRef = useRef(false);

  const handleScan = useCallback(() => {
    startScan();

    const callbacks = {
      onProgress: (p: { stage: ScanStage; progress: number; stagesCompleted: ScanStage[] }) => {
        updateProgress(p);
      },
      onActivity: (event: ScanActivityEvent) => {
        addActivity({ ...event, timestamp: event.timestamp || new Date().toLocaleTimeString() });
      },
      onComplete: (scanResult: { passed: boolean; score: number; issues: { severity: string; title: string; description: string; suggestedFix: string }[]; checksPassed: number; checksTotal: number; completedAt: string }) => {
        completeScan({
          passed: scanResult.passed,
          score: scanResult.score,
          issues: scanResult.issues.map((i) => ({
            severity: i.severity as "critical" | "warning" | "info",
            title: i.title,
            description: i.description,
            suggestedFix: i.suggestedFix,
          })),
          checksPassed: scanResult.checksPassed,
          checksTotal: scanResult.checksTotal,
          completedAt: scanResult.completedAt,
        });
      },
      onError: () => {
        // handle error
      },
    };

    scanService.startScan(callbacks);
  }, [startScan, updateProgress, addActivity, completeScan]);

  useEffect(() => {
    if (!hasStartedRef.current) {
      hasStartedRef.current = true;
      handleScan();
    }
  }, [handleScan]);

  useEffect(() => {
    if (isComplete && result) {
      const delay = result.passed ? 800 : 1200;
      const timer = setTimeout(() => {
        navigate(
          result.passed ? ROUTES.READY : ROUTES.SCAN_RESULTS,
          { replace: true }
        );
      }, delay);
      return () => clearTimeout(timer);
    }
  }, [isComplete, result, navigate]);

  const feedItems = activity.map((event, i) => ({
    id: `activity-${activityIdCounter++}-${i}`,
    timestamp: event.timestamp,
    message: event.message,
    type: event.type,
  }));

  const currentStageLabel = progress
    ? SCAN.STAGES[progress.stage]?.label ?? "Scanning..."
    : "Starting scan...";

  const currentStageDesc = progress
    ? SCAN.STAGES[progress.stage]?.description ?? ""
    : SCAN.DESCRIPTION;

  return (
    <div className="h-full flex flex-col bg-bg-primary">
      <header className="flex items-center justify-between px-10 py-5 border-b border-border">
        <div className="flex items-center gap-4">
          <div className="w-7 h-7 rounded-[10px] bg-primary-muted flex items-center justify-center">
            <svg className="w-3.5 h-3.5 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
          </div>
          <h1 className="text-base font-semibold text-text-primary">{SCAN.TITLE}</h1>
        </div>
        {isComplete && result && (
          <span className={`text-xs font-medium px-3 py-1.5 rounded-[10px] ${
            result.passed ? "bg-success-muted text-success" : "bg-danger-muted text-danger"
          }`}>
            {result.passed ? "Passed" : "Issues Found"}
          </span>
        )}
      </header>

      <div className="flex-1 flex gap-8 px-10 pb-10 pt-8 overflow-hidden">
        {/* LEFT - Visualization */}
        <div className="flex-1 flex flex-col gap-6 min-w-0">
          <Card variant="bordered" className="rounded-[20px] flex-1">
            <CardContent className="flex flex-col items-center justify-center h-full py-12">
              <ProgressRing
                progress={progress?.progress ?? 0}
                size={180}
                strokeWidth={8}
                variant={
                  isComplete && result?.passed
                    ? "success"
                    : isComplete && !result?.passed
                      ? "danger"
                      : "primary"
                }
              />
              <h2 className="text-xl font-medium text-text-primary mt-8 mb-2">
                {currentStageLabel}
              </h2>
              <p className="text-sm text-text-muted text-center max-w-md leading-relaxed">
                {currentStageDesc}
              </p>
              {isComplete && result && (
                <div className="flex items-center gap-6 mt-8">
                  <div className="text-center">
                    <div className="text-2xl font-semibold text-text-primary">{result.score}</div>
                    <div className="text-xs text-text-muted mt-0.5">Score</div>
                  </div>
                  <div className="w-px h-10 bg-border" />
                  <div className="text-center">
                    <div className="text-2xl font-semibold text-success">{result.checksPassed}</div>
                    <div className="text-xs text-text-muted mt-0.5">Passed</div>
                  </div>
                  <div className="w-px h-10 bg-border" />
                  <div className="text-center">
                    <div className="text-2xl font-semibold text-text-primary">{result.checksTotal}</div>
                    <div className="text-xs text-text-muted mt-0.5">Total</div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* RIGHT - Progress & Activity */}
        <div className="w-96 shrink-0 flex flex-col gap-6 overflow-y-auto">
          <Card variant="bordered" className="rounded-[20px]">
            <CardContent className="px-6 py-6">
              <div className="text-xs font-medium text-text-secondary uppercase tracking-wider mb-4">
                Scan Stages
              </div>
              {progress && (
                <ScanProgress
                  currentStage={progress.stage}
                  stagesCompleted={progress.stagesCompleted}
                />
              )}
              {!progress && (
                <div className="flex items-center justify-center h-32 text-sm text-text-muted">
                  Initializing...
                </div>
              )}
            </CardContent>
          </Card>

          <Card variant="bordered" className="rounded-[20px]">
            <CardContent className="px-6 py-6">
              <div className="text-xs font-medium text-text-secondary uppercase tracking-wider mb-3">
                Activity Log
              </div>
              <ActivityFeed items={feedItems} maxHeight="200px" />
            </CardContent>
          </Card>

          {!isScanning && !isComplete && (
            <Button className="w-full" onClick={handleScan}>
              Retry Scan
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
