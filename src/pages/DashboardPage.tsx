import { useNavigate } from "react-router-dom";
import { Button } from "../components/shared/Button";
import { Card, CardContent } from "../components/shared/Card";
import { StatusBadge } from "../components/shared/StatusBadge";
import { Logo } from "../components/shared/Logo";
import { PageTransition } from "../components/layout/PageTransition";
import { ROUTES } from "../constants/routes";
import { DASHBOARD } from "../constants/text";
import { useAuthStore } from "../stores/auth-store";

interface StatRowProps {
  label: string;
  value: string;
  variant?: "default" | "success" | "warning" | "danger";
}

function StatRow({ label, value, variant = "default" }: StatRowProps) {
  const valueColors: Record<string, string> = {
    default: "text-text-primary",
    success: "text-success",
    warning: "text-warning",
    danger: "text-danger",
  };

  return (
    <div className="flex items-center justify-between py-2.5 first:pt-0 last:pb-0">
      <span className="text-sm text-text-muted">{label}</span>
      <span className={`text-sm font-medium ${valueColors[variant]}`}>
        {value}
      </span>
    </div>
  );
}

export function DashboardPage() {
  const navigate = useNavigate();
  const name = useAuthStore((s) => s.name);

  const stats = [
    { label: DASHBOARD.CARDS.ENVIRONMENT_SCORE, value: "94/100", variant: "success" as const },
    { label: DASHBOARD.CARDS.CONNECTED_DISPLAYS, value: "1", variant: "success" as const },
    { label: DASHBOARD.CARDS.SECURITY_CHECKS_PASSED, value: "12 of 12", variant: "success" as const },
    { label: DASHBOARD.CARDS.LAST_VERIFICATION, value: "Not yet", variant: "warning" as const },
    { label: DASHBOARD.CARDS.SCAN_ATTEMPTS, value: "0", variant: "default" as const },
    { label: DASHBOARD.CARDS.SECURITY_HEALTH, value: "Ready", variant: "success" as const },
  ];

  return (
    <div className="h-full flex flex-col bg-bg-primary">
      <header className="flex items-center justify-between px-10 py-5 border-b border-border">
        <Logo size="sm" />
        <div className="flex items-center gap-4">
          <StatusBadge variant="success" label="Connected" />
          <span className="text-sm text-text-muted">{name}</span>
        </div>
      </header>

      <div className="flex-1 flex gap-0 px-10 pb-10 overflow-hidden">
        {/* LEFT SIDEBAR */}
        <div className="w-56 shrink-0 flex flex-col gap-3 pt-6">
          <div className="text-[11px] uppercase tracking-widest text-text-muted/50 font-medium px-1 mb-2">
            Navigation
          </div>
          <button className="flex items-center gap-3 px-4 py-3 rounded-[12px] bg-[#111111] text-sm text-white font-medium text-left transition-colors hover:bg-[#2A2A2A]">
            <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="1" y="1" width="6" height="6" rx="1" />
              <rect x="9" y="1" width="6" height="6" rx="1" />
              <rect x="1" y="9" width="6" height="6" rx="1" />
              <rect x="9" y="9" width="6" height="6" rx="1" />
            </svg>
            Dashboard
          </button>
          <div className="flex-1" />
          <div className="text-[11px] uppercase tracking-widest text-text-muted/50 font-medium px-1 mb-1">
            System
          </div>
          <div className="bg-white border border-border rounded-[16px] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-text-muted">Version</span>
              <span className="text-xs text-text-secondary">1.0.0</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-text-muted">Session</span>
              <span className="text-xs text-success">Secure</span>
            </div>
          </div>
        </div>

        {/* CENTER PANEL - Main scan action */}
        <div className="flex-1 flex flex-col items-center justify-center px-12">
          <PageTransition isVisible>
            <div className="flex flex-col items-center">
              <div
                onClick={() => navigate(ROUTES.SCAN)}
                className="relative w-44 h-44 rounded-full bg-white border border-border cursor-pointer
                  hover:border-border-hover hover:shadow-[0_0_0_4px_rgba(0,112,243,0.06)]
                  transition-all duration-300 group flex items-center justify-center mb-8"
              >
                <div className="absolute inset-2 rounded-full bg-bg-secondary flex items-center justify-center">
                  <svg
                    className="w-10 h-10 text-text-muted group-hover:text-primary transition-colors duration-300"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
              </div>

              <h2 className="text-xl font-semibold text-text-primary mb-2">
                Environment Security Scan
              </h2>
              <p className="text-sm text-text-muted text-center max-w-sm mb-8 leading-relaxed">
                {DASHBOARD.SCAN_BUTTON_DESCRIPTION}
              </p>
              <Button
                size="lg"
                onClick={() => navigate(ROUTES.SCAN)}
                className="px-8"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
                {DASHBOARD.SCAN_BUTTON}
              </Button>
            </div>
          </PageTransition>
        </div>

        {/* RIGHT PANEL - Summary */}
        <div className="w-72 shrink-0 flex flex-col gap-4 pt-6">
          <div className="text-[11px] uppercase tracking-widest text-text-muted/50 font-medium px-1 mb-1">
            Summary
          </div>

          <Card variant="bordered" className="rounded-[16px]">
            <CardContent className="px-6 py-5">
              <div className="text-xs font-medium text-text-secondary uppercase tracking-wider mb-1">
                {DASHBOARD.CARDS.INTERVIEW_READINESS}
              </div>
              <StatusBadge variant="success" label="Ready to scan" className="mt-2" />
              <div className="mt-4 pt-4 border-t border-border space-y-0">
                {stats.slice(0, 3).map((stat) => (
                  <StatRow key={stat.label} {...stat} />
                ))}
              </div>
            </CardContent>
          </Card>

          <Card variant="bordered" className="rounded-[16px]">
            <CardContent className="px-6 py-5">
              <div className="text-xs font-medium text-text-secondary uppercase tracking-wider mb-1">
                Activity
              </div>
              <div className="mt-3 space-y-0">
                {stats.slice(3).map((stat) => (
                  <StatRow key={stat.label} {...stat} />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
