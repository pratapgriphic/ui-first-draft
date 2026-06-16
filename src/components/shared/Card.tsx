import type { ReactNode, HTMLAttributes } from "react";
import { cn } from "../../utils/cn";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "surface" | "secondary" | "card" | "bordered";
  children: ReactNode;
}

const variantStyles: Record<string, string> = {
  surface: "bg-bg-surface",
  secondary: "bg-bg-secondary",
  card: "bg-bg-card",
  bordered: "bg-bg-card border border-border",
};

export function Card({
  variant = "card",
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[20px] transition-all duration-200",
        variantStyles[variant],
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("px-8 py-6 border-b border-border", className)} {...props}>
      {children}
    </div>
  );
}

export function CardContent({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("px-8 py-6", className)} {...props}>
      {children}
    </div>
  );
}
