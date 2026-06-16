import type { ScanStage } from "../../types/scan";
import { ScanStageCard } from "./ScanStageCard";
import { SCAN_STAGE_ORDER } from "../../constants/scan";

interface ScanProgressProps {
  currentStage: ScanStage;
  stagesCompleted: ScanStage[];
}

export function ScanProgress({
  currentStage,
  stagesCompleted,
}: ScanProgressProps) {
  return (
    <div className="space-y-2">
      {SCAN_STAGE_ORDER.map((stage, index) => (
        <ScanStageCard
          key={stage}
          stage={stage}
          index={index}
          isActive={stage === currentStage && !stagesCompleted.includes(stage)}
          isComplete={stagesCompleted.includes(stage)}
        />
      ))}
    </div>
  );
}
