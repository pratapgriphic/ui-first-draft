import type { ReactNode } from "react";
import { cn } from "../../utils/cn";

interface PageContainerProps {
  children: ReactNode;
  className?: string;
}

export function PageContainer({
  children,
  className,
}: PageContainerProps) {
  return (
    <div
      className={cn(
        "flex-1 flex flex-col overflow-hidden",
        className
      )}
    >
      {children}
    </div>
  );
}
