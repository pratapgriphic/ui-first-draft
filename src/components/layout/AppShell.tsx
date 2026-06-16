import type { ReactNode } from "react";
import { cn } from "../../utils/cn";

interface AppShellProps {
  children: ReactNode;
  className?: string;
}

export function AppShell({ children, className }: AppShellProps) {
  return (
    <div
      className={cn(
        "h-screen w-screen overflow-hidden",
        "bg-bg-primary text-text-primary",
        "flex flex-col antialiased",
        className,
      )}
    >
      {children}
    </div>
  );
}
