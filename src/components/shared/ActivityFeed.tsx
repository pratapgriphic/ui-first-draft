import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "../../utils/cn";

interface ActivityFeedItem {
  id: string;
  timestamp: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
}

interface ActivityFeedProps {
  items: ActivityFeedItem[];
  maxHeight?: string;
  className?: string;
  renderItem?: (item: ActivityFeedItem) => ReactNode;
}

const colorMap: Record<string, string> = {
  info: "text-text-muted before:bg-text-muted/30",
  success: "text-success before:bg-success",
  warning: "text-warning before:bg-warning",
  error: "text-danger before:bg-danger",
};

export function ActivityFeed({
  items,
  maxHeight = "320px",
  className,
  renderItem,
}: ActivityFeedProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [items.length]);

  return (
    <div
      className={cn(
        "overflow-y-auto rounded-[20px] bg-bg-card",
        className
      )}
      style={{ maxHeight }}
    >
      {items.length === 0 ? (
        <div className="flex items-center justify-center h-28 text-sm text-text-muted">
          No activity yet
        </div>
      ) : (
        <div className="p-5 space-y-1">
          {items.map((item) =>
            renderItem ? (
              renderItem(item)
            ) : (
              <div
                key={item.id}
                className="flex items-start gap-3 py-2 text-xs"
              >
                <span className="text-text-muted/50 shrink-0 w-16 font-mono">
                  {item.timestamp}
                </span>
                <span className={cn(
                  "shrink-0 w-1.5 h-1.5 rounded-full mt-1.5",
                  colorMap[item.type]?.split(' ')[1] || "bg-text-muted/30"
                )} />
                <span className={cn(
                  "text-text-muted",
                  item.type === "error" && "text-danger",
                  item.type === "success" && "text-success",
                )}>
                  {item.message}
                </span>
              </div>
            )
          )}
          <div ref={bottomRef} />
        </div>
      )}
    </div>
  );
}
