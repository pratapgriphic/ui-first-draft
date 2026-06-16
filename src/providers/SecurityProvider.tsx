import type { ReactNode } from "react";
import { useInterviewStore } from "../stores/interview-store";
import { useInterviewSecurity } from "../hooks/useInterviewSecurity";
import { cn } from "../utils/cn";

interface SecurityProviderProps {
  children: ReactNode;
}

export function SecurityProvider({ children }: SecurityProviderProps) {
  const status = useInterviewStore((s) => s.status);
  const { label } = useInterviewSecurity();
  const isActive = status === "active";

  return (
    <>
      <div
        className={cn(
          "fixed top-3 right-3 z-50 flex items-center gap-2 px-2.5 py-1",
          "rounded-[10px] text-[10px] font-mono tracking-wider uppercase",
          "pointer-events-none select-none",
          "transition-all duration-700",
          isActive
            ? "bg-white/80 text-text-muted/50 opacity-100 border border-border/50"
            : "opacity-0",
        )}
        aria-hidden
      >
        <span
          className={cn(
            "w-1.5 h-1.5 rounded-full transition-colors duration-500",
            isActive ? "bg-primary/50" : "bg-text-muted/30",
          )}
        />
        {label}
      </div>
      {children}
    </>
  );
}
