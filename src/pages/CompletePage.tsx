import { useEffect, useRef } from "react";
import { PageContainer } from "../components/layout/PageContainer";
import { PageTransition } from "../components/layout/PageTransition";
import { COMPLETE, APP } from "../constants/text";
import { tauriService } from "../services/tauri-service";
import { interviewService } from "../services/interview-service";

export function CompletePage() {
  const hasRunRef = useRef(false);

  useEffect(() => {
    interviewService.stopMonitoringFeed();

    const timer = setTimeout(() => {
      if (!hasRunRef.current) {
        hasRunRef.current = true;
        tauriService.closeApplication();
      }
    }, COMPLETE.REDIRECT_DELAY_MS);

    return () => clearTimeout(timer);
  }, []);

  return (
    <PageContainer>
      <PageTransition isVisible className="flex-1 flex flex-col">
        <div className="flex-1 flex flex-col items-center justify-center px-12">
          <div className="flex flex-col items-center text-center max-w-xs">
            <div className="w-16 h-16 rounded-full bg-success-muted flex items-center justify-center mb-8">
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

            <h1 className="text-3xl font-bold tracking-tight text-text-primary mb-3">
              {COMPLETE.TITLE}
            </h1>
            <p className="text-sm text-text-muted mb-1">
              {COMPLETE.DESCRIPTION}
            </p>
            <p className="text-sm text-text-muted/60 mb-10">
              {COMPLETE.SUBTITLE}
            </p>

            <div className="flex items-center gap-3 text-xs text-text-muted/40">
              <svg
                className="w-3.5 h-3.5 animate-spin"
                viewBox="0 0 24 24"
                fill="none"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                />
              </svg>
              {COMPLETE.CLOSING}
            </div>

            <span className="text-xs text-text-muted/20 mt-12">
              {APP.COPYRIGHT}
            </span>
          </div>
        </div>
      </PageTransition>
    </PageContainer>
  );
}
