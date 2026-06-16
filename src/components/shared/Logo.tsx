import { cn } from "../../utils/cn";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  className?: string;
}

const sizeMap: Record<string, { icon: string; text: string }> = {
  sm: { icon: "w-7 h-7", text: "text-base" },
  md: { icon: "w-9 h-9", text: "text-xl" },
  lg: { icon: "w-14 h-14", text: "text-3xl" },
};

export function Logo({ size = "md", showText = true, className }: LogoProps) {
  const s = sizeMap[size];
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className={cn("relative", s.icon)}>
        <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
          <circle cx="16" cy="16" r="15" stroke="#2563EB" strokeWidth="2" opacity="0.3" />
          <circle cx="16" cy="16" r="10" stroke="#2563EB" strokeWidth="2" opacity="0.6" />
          <circle cx="16" cy="16" r="5" fill="#2563EB" />
          <circle cx="24" cy="8" r="2.5" fill="#2563EB" opacity="0.8" />
        </svg>
      </div>
      {showText && (
        <span
          className={cn(
            "font-semibold tracking-tight text-text-primary",
            s.text
          )}
        >
          Pulse
        </span>
      )}
    </div>
  );
}
