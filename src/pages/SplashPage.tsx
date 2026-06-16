import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Logo } from "../components/shared/Logo";
import { ROUTES } from "../constants/routes";
import { SPLASH } from "../constants/text";
import { useUiStore } from "../stores/ui-store";

const SPLASH_DURATION_MS = 2200;

export function SplashPage() {
  const navigate = useNavigate();
  const setSplashComplete = useUiStore((s) => s.setSplashComplete);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const show = setTimeout(() => setIsVisible(true), 100);
    const complete = setTimeout(() => {
      setSplashComplete();
      navigate(ROUTES.WELCOME, { replace: true });
    }, SPLASH_DURATION_MS);

    return () => {
      clearTimeout(show);
      clearTimeout(complete);
    };
  }, [navigate, setSplashComplete]);

  return (
    <div className="h-full flex flex-col items-center justify-center bg-bg-primary">
      <div
        className={`flex flex-col items-center gap-8 transition-all duration-700 ease-out ${
          isVisible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-6"
        }`}
      >
        <Logo size="lg" />
        <div className="flex flex-col items-center gap-2">
          <span className="text-3xl font-bold tracking-tight text-text-primary">
            Pulse
          </span>
          <span className="text-sm text-text-muted/70 font-medium tracking-wide">
            Interview Security Platform
          </span>
        </div>
        <div className="flex flex-col items-center gap-3 mt-2">
          <div className="w-32 h-[3px] rounded-full bg-border overflow-hidden">
            <div
              className="h-full bg-primary rounded-full"
              style={{
                width: "35%",
                animation: "pulse 1.5s ease-in-out infinite",
              }}
            />
          </div>
          <span className="text-[11px] text-text-muted/40 tracking-wider uppercase">
            {SPLASH.LOADING}
          </span>
        </div>
      </div>
    </div>
  );
}
