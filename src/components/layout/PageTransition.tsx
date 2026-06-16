import type { ReactNode } from "react";
import { cn } from "../../utils/cn";

interface PageTransitionProps {
  children: ReactNode;
  className?: string;
  isVisible?: boolean;
}

export function PageTransition({
  children,
  className,
  isVisible = true,
}: PageTransitionProps) {
  return (
    <div
      className={cn(
        "transition-all duration-200 ease-out will-change-transform",
        isVisible
          ? "opacity-100 translate-y-0 scale-100"
          : "opacity-0 translate-y-2 scale-[0.99]",
        className,
      )}
    >
      {children}
    </div>
  );
}
