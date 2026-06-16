export const THEME = {
  colors: {
    bg: {
      primary: "#0B1220",
      surface: "#111827",
      elevated: "#1F2937",
    },
    primary: {
      DEFAULT: "#2563EB",
      hover: "#1D4ED8",
      muted: "rgba(37, 99, 235, 0.15)",
    },
    success: {
      DEFAULT: "#10B981",
      muted: "rgba(16, 185, 129, 0.15)",
    },
    warning: {
      DEFAULT: "#F59E0B",
      muted: "rgba(245, 158, 11, 0.15)",
    },
    danger: {
      DEFAULT: "#EF4444",
      muted: "rgba(239, 68, 68, 0.15)",
    },
    text: {
      primary: "#F9FAFB",
      muted: "#9CA3AF",
    },
    border: {
      DEFAULT: "rgba(156, 163, 175, 0.12)",
      hover: "rgba(156, 163, 175, 0.25)",
    },
  },
  radius: {
    sm: "6px",
    md: "8px",
    lg: "12px",
    xl: "16px",
    full: "9999px",
  },
  transitions: {
    fast: "150ms ease",
    normal: "200ms ease",
    slow: "300ms ease",
  },
} as const;
