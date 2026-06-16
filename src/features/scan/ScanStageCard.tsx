import type { ScanStage } from "../../types/scan";
import { SCAN_STAGES } from "../../constants/scan";
import { cn } from "../../utils/cn";

interface ScanStageCardProps {
  stage: ScanStage;
  isActive: boolean;
  isComplete: boolean;
  index: number;
}

const statusIcon = (isComplete: boolean, isActive: boolean, idx: number) => {
  if (isComplete) {
    return (
      <div className="w-7 h-7 rounded-full bg-success-muted flex items-center justify-center">
        <svg className="w-3.5 h-3.5 text-success" viewBox="0 0 16 16" fill="none">
          <path
            d="M4 8l3 3 5-6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    );
  }
  if (isActive) {
    return (
      <div className="w-7 h-7 rounded-full bg-primary-muted flex items-center justify-center">
        <div className="w-2.5 h-2.5 bg-primary rounded-full animate-pulse" />
      </div>
    );
  }
  return (
    <div className="w-7 h-7 rounded-full bg-bg-card flex items-center justify-center">
      <span className="text-xs text-text-muted/50">{idx + 1}</span>
    </div>
  );
};

export function ScanStageCard({
  stage,
  isActive,
  isComplete,
  index,
}: ScanStageCardProps) {
  const stageInfo = SCAN_STAGES.find((s) => s.id === stage);

  if (!stageInfo) return null;

  return (
    <div
      className={cn(
        "flex items-center gap-4 p-4 rounded-[20px] transition-all duration-500",
        isActive && "bg-bg-card ring-1 ring-primary/15",
        isComplete && "bg-bg-card/50",
        !isActive && !isComplete && "bg-transparent"
      )}
    >
      <div className="shrink-0">{statusIcon(isComplete, isActive, index)}</div>
      <div className="flex-1 min-w-0">
        <div
          className={cn(
            "text-sm font-medium transition-colors duration-300",
            isActive && "text-text-primary",
            isComplete && "text-text-secondary",
            !isActive && !isComplete && "text-text-muted"
          )}
        >
          {stageInfo.label}
        </div>
        {isActive && (
          <div className="text-xs text-text-muted mt-0.5">
            {stageInfo.description}
          </div>
        )}
      </div>
      <div className="text-xs text-text-muted/40 shrink-0 font-mono">
        {isComplete ? "✓" : isActive ? "⟳" : `${index + 1}/${SCAN_STAGES.length}`}
      </div>
    </div>
  );
}
