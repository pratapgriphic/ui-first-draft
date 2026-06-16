import type { MonitoringCategory } from "../../types/interview";
import { cn } from "../../utils/cn";

interface MonitoringCardProps {
  label: string;
  description: string;
  category: MonitoringCategory;
  isActive: boolean;
}

const categoryColors: Record<MonitoringCategory, { dot: string; bg: string }> = {
  display: { dot: "bg-primary", bg: "bg-primary-muted" },
  environment: { dot: "bg-success", bg: "bg-success-muted" },
  security: { dot: "bg-primary", bg: "bg-primary-muted" },
  virtualization: { dot: "bg-warning", bg: "bg-warning-muted" },
};

export function MonitoringCard({
  label,
  description,
  category,
  isActive,
}: MonitoringCardProps) {
  const colors = categoryColors[category];

  return (
    <div
      className={cn(
        "rounded-[20px] p-6 transition-all duration-500",
        isActive
          ? "bg-bg-card ring-1 ring-border"
          : "bg-bg-card/50 opacity-50"
      )}
    >
      <div className="flex items-center justify-between mb-4">
        <div className={cn(
          "w-3 h-3 rounded-full transition-colors duration-300",
          isActive ? colors.dot : "bg-text-muted/30",
          isActive && "animate-pulse"
        )}
        />
        <span
          className={cn(
            "text-[11px] font-medium px-2.5 py-1 rounded-[10px] uppercase tracking-wider",
            isActive
              ? "bg-success-muted text-success"
              : "bg-bg-card text-text-muted"
          )}
        >
          {isActive ? "Active" : "Inactive"}
        </span>
      </div>
      <div className="text-sm font-medium text-text-primary mb-1">
        {label}
      </div>
      <div className="text-xs text-text-muted leading-relaxed">
        {description}
      </div>
    </div>
  );
}
