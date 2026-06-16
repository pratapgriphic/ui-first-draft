import type { ScanIssue } from "../../types/scan";
import { cn } from "../../utils/cn";

interface ScanIssuesListProps {
  issues: ScanIssue[];
}

const severityConfig: Record<
  string,
  { icon: string; label: string; container: string; badge: string }
> = {
  critical: {
    icon: "!",
    label: "Critical",
    container: "bg-danger-muted/30 border-danger/15",
    badge: "bg-danger/15 text-danger",
  },
  warning: {
    icon: "!",
    label: "Warning",
    container: "bg-warning-muted/30 border-warning/15",
    badge: "bg-warning/15 text-warning",
  },
  info: {
    icon: "i",
    label: "Info",
    container: "bg-primary-muted/30 border-primary/15",
    badge: "bg-primary/15 text-primary",
  },
};

export function ScanIssuesList({ issues }: ScanIssuesListProps) {
  if (issues.length === 0) return null;

  return (
    <div className="space-y-4">
      {issues.map((issue, index) => {
        const config = severityConfig[issue.severity] || severityConfig.info;
        return (
          <div
            key={index}
            className={cn(
              "rounded-[20px] border p-6",
              config.container
            )}
          >
            <div className="flex items-start gap-4">
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0 mt-0.5",
                config.badge
              )}>
                {config.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-2">
                  <h4 className="text-base font-medium text-text-primary">
                    {issue.title}
                  </h4>
                  <span
                    className={cn(
                      "text-[11px] px-2.5 py-1 rounded-[10px] font-medium uppercase tracking-wide",
                      config.badge
                    )}
                  >
                    {config.label}
                  </span>
                </div>
                <p className="text-sm text-text-muted mb-3 leading-relaxed">
                  {issue.description}
                </p>
                <div className="flex items-start gap-2 text-sm text-text-secondary">
                  <span className="font-medium shrink-0">Fix:</span>
                  <span>{issue.suggestedFix}</span>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
