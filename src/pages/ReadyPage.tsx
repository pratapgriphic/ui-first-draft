import { useNavigate } from "react-router-dom";
import { Button } from "../components/shared/Button";
import { Card, CardContent } from "../components/shared/Card";
import { StatusBadge } from "../components/shared/StatusBadge";
import { PageContainer } from "../components/layout/PageContainer";
import { PageTransition } from "../components/layout/PageTransition";
import { ROUTES } from "../constants/routes";
import { READY } from "../constants/text";
import { useScanStore } from "../stores/scan-store";
import { useInterviewStore } from "../stores/interview-store";

export function ReadyPage() {
  const navigate = useNavigate();
  const result = useScanStore((s) => s.result);
  const setReady = useInterviewStore((s) => s.setReady);

  const checksPassed = result?.checksPassed ?? 12;
  const checksTotal = result?.checksTotal ?? 12;
  const score = result?.score ?? 100;
  const completedAt = result?.completedAt ?? new Date().toLocaleTimeString();

  const handleStart = () => {
    setReady();
    navigate(ROUTES.INTERVIEW);
  };

  return (
    <PageContainer>
      <PageTransition isVisible className="flex-1 flex flex-col">
        <div className="flex-1 flex flex-col items-center justify-center px-12 py-12">
          <div className="flex flex-col items-center text-center w-full max-w-md">
            <div className="w-16 h-16 rounded-full bg-success-muted flex items-center justify-center mb-6">
              <svg
                className="w-7 h-7 text-success"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-text-primary mb-3">
              {READY.TITLE}
            </h1>
            <p className="text-sm text-text-muted leading-relaxed mb-8">
              {READY.DESCRIPTION}
            </p>

            <Card variant="bordered" className="rounded-[16px] w-full mb-6">
              <CardContent className="px-6 py-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-muted">Security Score</span>
                  <span className="text-sm font-medium text-success">{score}%</span>
                </div>
                <div className="h-px bg-border" />
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-muted">{READY.CHECKS_PASSED}</span>
                  <span className="text-sm font-medium text-text-primary">
                    {checksPassed}/{checksTotal}
                  </span>
                </div>
                <div className="h-px bg-border" />
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-muted">{READY.COMPLETED_AT}</span>
                  <span className="text-sm font-medium text-text-primary">
                    {completedAt}
                  </span>
                </div>
                <div className="h-px bg-border" />
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-muted">Status</span>
                  <StatusBadge variant="success" label="Verified" />
                </div>
              </CardContent>
            </Card>

            <Card variant="bordered" className="rounded-[16px] w-full mb-8 bg-warning-muted/20 border-warning/15">
              <CardContent className="flex items-start gap-3 px-6 py-5">
                <span className="text-warning shrink-0 mt-0.5 text-sm">ℹ</span>
                <p className="text-xs text-text-muted leading-relaxed text-left">
                  {READY.DISCLAIMER}
                </p>
              </CardContent>
            </Card>

            <Button className="w-full" size="lg" onClick={handleStart}>
              {READY.START_BUTTON}
            </Button>
          </div>
        </div>
      </PageTransition>
    </PageContainer>
  );
}
