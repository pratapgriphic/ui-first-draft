import { useNavigate } from "react-router-dom";
import { Button } from "../components/shared/Button";
import { Card, CardContent } from "../components/shared/Card";
import { PageContainer } from "../components/layout/PageContainer";
import { PageTransition } from "../components/layout/PageTransition";
import { ScanIssuesList } from "../features/scan/ScanIssuesList";
import { ROUTES } from "../constants/routes";
import { SCAN_RESULTS } from "../constants/text";
import { useScanStore } from "../stores/scan-store";

export function ScanResultsPage() {
  const navigate = useNavigate();
  const result = useScanStore((s) => s.result);

  const issues = result?.issues ?? [];
  const score = result?.score ?? 0;
  const checksPassed = result?.checksPassed ?? 0;
  const checksTotal = result?.checksTotal ?? 0;

  return (
    <PageContainer>
      <PageTransition isVisible className="flex-1 flex flex-col">
        <div className="flex-1 flex flex-col items-center justify-center px-12 py-12">
          <div className="flex flex-col w-full max-w-lg">
            <div className="flex flex-col items-center text-center mb-10">
              <div className="w-16 h-16 rounded-full bg-danger-muted flex items-center justify-center mb-6">
                <svg
                  className="w-7 h-7 text-danger"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="15" y1="9" x2="9" y2="15" />
                  <line x1="9" y1="9" x2="15" y2="15" />
                </svg>
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-text-primary mb-3">
                {SCAN_RESULTS.FAILED_TITLE}
              </h1>
              <p className="text-sm text-text-muted max-w-sm">
                {SCAN_RESULTS.FAILED_DESCRIPTION}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-8">
              <Card variant="bordered" className="rounded-[16px]">
                <CardContent className="text-center py-5 px-4">
                  <div className="text-3xl font-semibold text-danger">{score}</div>
                  <div className="text-xs text-text-muted mt-1">Score</div>
                </CardContent>
              </Card>
              <Card variant="bordered" className="rounded-[16px]">
                <CardContent className="text-center py-5 px-4">
                  <div className="text-3xl font-semibold text-warning">
                    {checksPassed}
                  </div>
                  <div className="text-xs text-text-muted mt-1">Passed</div>
                </CardContent>
              </Card>
              <Card variant="bordered" className="rounded-[16px]">
                <CardContent className="text-center py-5 px-4">
                  <div className="text-3xl font-semibold text-danger">
                    {checksTotal - checksPassed}
                  </div>
                  <div className="text-xs text-text-muted mt-1">Failed</div>
                </CardContent>
              </Card>
            </div>

            <ScanIssuesList issues={issues} />

            <div className="flex gap-4 mt-8">
              <Button
                variant="secondary"
                className="flex-1"
                onClick={() => navigate(ROUTES.SCAN)}
              >
                {SCAN_RESULTS.RESCAN_BUTTON}
              </Button>
              <Button className="flex-1">
                {SCAN_RESULTS.FIX_ISSUES_BUTTON}
              </Button>
            </div>
          </div>
        </div>
      </PageTransition>
    </PageContainer>
  );
}
