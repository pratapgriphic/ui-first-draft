import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "../../utils/cn";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="flex flex-col gap-2">
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium text-text-secondary"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={cn(
            "w-full px-4 py-2.5 text-sm",
            "rounded-[12px]",
            "bg-white border border-border",
            "text-text-primary placeholder:text-text-muted/50",
            "transition-all duration-200",
            "focus:outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary/30",
            "hover:border-border-hover",
            error && "border-danger/40 focus:ring-danger/15 focus:border-danger/40",
            className,
          )}
          {...props}
        />
        {error && (
          <span className="text-xs text-danger mt-0.5 ml-1">{error}</span>
        )}
      </div>
    );
  },
);

Input.displayName = "Input";
