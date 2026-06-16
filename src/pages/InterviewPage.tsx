import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Timer } from "../components/shared/Timer";
import { Card, CardContent } from "../components/shared/Card";
import { StatusBadge } from "../components/shared/StatusBadge";
import { MonitoringCard } from "../features/interview/MonitoringCard";
import { LiveFeed } from "../features/interview/LiveFeed";
import { ROUTES } from "../constants/routes";
import { INTERVIEW } from "../constants/text";
import { INTERVIEW_DURATION_SECONDS } from "../constants/interview";
import { useInterviewStore } from "../stores/interview-store";
import { interviewService } from "../services/interview-service";

export function InterviewPage() {
  const navigate = useNavigate();
  const {
    status,
    elapsedSeconds,
    monitoringEvents,
    startInterview,
    tick,
    completeInterview,
    addMonitoringEvent,
  } = useInterviewStore();

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const hasStartedRef = useRef(false);

  useEffect(() => {
    if (status === "ready" && !hasStartedRef.current) {
      hasStartedRef.current = true;
      startInterview();
      interviewService.startInterview();

      interviewService.startMonitoringFeed({
        onMonitoringEvent: (event) => {
          addMonitoringEvent(event);
        },
      });
    }
  }, [status, startInterview, addMonitoringEvent]);

  useEffect(() => {
    if (status === "active") {
      timerRef.current = setInterval(() => {
        tick();
      }, 1000);
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [status, tick]);

  useEffect(() => {
    if (status === "active" && elapsedSeconds >= INTERVIEW_DURATION_SECONDS) {
      completeInterview();
      interviewService.stopMonitoringFeed();
      setTimeout(() => {
        navigate(ROUTES.COMPLETE, { replace: true });
      }, 500);
    }
  }, [elapsedSeconds, status, completeInterview, navigate]);

  const remainingSeconds = Math.max(0, INTERVIEW_DURATION_SECONDS - elapsedSeconds);
  const timerVariant =
    remainingSeconds < 300 ? "danger" : remainingSeconds < 1800 ? "warning" : "default";

  return (
    <div className="h-full flex flex-col bg-bg-primary">
      <header className="flex items-center justify-between px-10 py-5 border-b border-border">
        <div className="flex items-center gap-4">
          <StatusBadge variant="success" label={INTERVIEW.VERIFIED} />
          <span className="text-sm font-medium text-text-primary">
            {INTERVIEW.TITLE}
          </span>
        </div>
        <StatusBadge variant="info" label="Live" />
      </header>

      <div className="flex-1 flex gap-8 px-10 pb-10 pt-8 overflow-hidden">
        {/* LEFT - Timer & Monitoring */}
        <div className="flex-1 flex flex-col gap-6 min-w-0">
          <Card variant="bordered" className="rounded-[20px] flex-1">
            <CardContent className="flex flex-col items-center justify-center h-full py-16">
              <span className="text-[11px] uppercase tracking-[0.2em] text-text-muted/50 font-medium mb-6">
                {INTERVIEW.TIMER_LABEL}
              </span>
              <Timer
                seconds={elapsedSeconds}
                size="xl"
                variant={timerVariant}
                className="mb-6"
              />
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
                  <span className="text-xs text-text-muted">Recording</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                  <span className="text-xs text-text-muted">Monitoring Active</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-2 gap-4">
            <MonitoringCard
              label={INTERVIEW.MONITORING.DISPLAY.label}
              description={INTERVIEW.MONITORING.DISPLAY.description}
              category="display"
              isActive
            />
            <MonitoringCard
              label={INTERVIEW.MONITORING.ENVIRONMENT.label}
              description={INTERVIEW.MONITORING.ENVIRONMENT.description}
              category="environment"
              isActive
            />
            <MonitoringCard
              label={INTERVIEW.MONITORING.SECURITY.label}
              description={INTERVIEW.MONITORING.SECURITY.description}
              category="security"
              isActive
            />
            <MonitoringCard
              label={INTERVIEW.MONITORING.VIRTUALIZATION.label}
              description={INTERVIEW.MONITORING.VIRTUALIZATION.description}
              category="virtualization"
              isActive
            />
          </div>
        </div>

        {/* RIGHT - Live Feed */}
        <div className="w-96 shrink-0 flex flex-col gap-4">
          <div className="text-[11px] uppercase tracking-widest text-text-muted/50 font-medium px-1">
            {INTERVIEW.LIVE_FEED_TITLE}
          </div>
          <Card variant="bordered" className="rounded-[20px] flex-1">
            <LiveFeed
              events={monitoringEvents ?? []}
              maxHeight="100%"
            />
          </Card>
        </div>
      </div>
    </div>
  );
}
