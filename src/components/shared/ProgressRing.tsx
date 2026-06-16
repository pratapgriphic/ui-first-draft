import { cn } from "../../utils/cn";

interface ProgressRingProps {
  progress: number;
  size?: number;
  strokeWidth?: number;
  className?: string;
  variant?: "primary" | "success" | "warning" | "danger";
}

const variantColors: Record<string, string> = {
  primary: "stroke-primary",
  success: "stroke-success",
  warning: "stroke-warning",
  danger: "stroke-danger",
};

const trackColors: Record<string, string> = {
  primary: "text-bg-card",
  success: "text-bg-card",
  warning: "text-bg-card",
  danger: "text-bg-card",
};

export function ProgressRing({
  progress,
  size = 140,
  strokeWidth = 6,
  className,
  variant = "primary",
}: ProgressRingProps) {
  const radius = (size - strokeWidth * 2) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className={cn("relative inline-flex items-center justify-center", className)}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="none"
          className={trackColors[variant]}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className={cn(
            "transition-all duration-1000 ease-out",
            variantColors[variant]
          )}
        />
      </svg>
      <span className="absolute text-3xl font-light tracking-tight text-text-primary tabular-nums">
        {Math.round(progress)}<span className="text-xl text-text-muted">%</span>
      </span>
    </div>
  );
}
