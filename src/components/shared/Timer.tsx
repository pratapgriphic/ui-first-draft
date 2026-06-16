import { cn } from "../../utils/cn";
import { formatElapsedTime } from "../../utils/format";

interface TimerProps {
  seconds: number;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  variant?: "default" | "warning" | "danger";
}

const sizeStyles: Record<string, string> = {
  sm: "text-3xl tracking-widest",
  md: "text-5xl tracking-widest",
  lg: "text-7xl tracking-widest",
  xl: "text-8xl tracking-widest",
};

const variantStyles: Record<string, string> = {
  default: "text-text-primary",
  warning: "text-warning",
  danger: "text-danger",
};

export function Timer({
  seconds,
  size = "md",
  className,
  variant = "default",
}: TimerProps) {
  return (
    <span
      className={cn(
        "font-mono font-light tabular-nums",
        sizeStyles[size],
        variantStyles[variant],
        className
      )}
    >
      {formatElapsedTime(seconds)}
    </span>
  );
}
