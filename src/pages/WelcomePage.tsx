import { useNavigate } from "react-router-dom";
import { Logo } from "../components/shared/Logo";
import { Button } from "../components/shared/Button";
import { PageContainer } from "../components/layout/PageContainer";
import { PageTransition } from "../components/layout/PageTransition";
import { ROUTES } from "../constants/routes";
import { WELCOME, APP } from "../constants/text";

export function WelcomePage() {
  const navigate = useNavigate();

  return (
    <PageContainer>
      <PageTransition isVisible className="flex-1 flex flex-col">
        <div className="flex-1 flex flex-col items-center justify-center px-12">
          <div className="flex flex-col items-center text-center max-w-sm">
            <Logo size="md" className="mb-8" />
            <h1 className="text-[32px] font-bold tracking-tight text-text-primary mb-4">
              {WELCOME.TITLE}
            </h1>
            <p className="text-sm text-text-muted leading-relaxed mb-20">
              {WELCOME.DESCRIPTION}
            </p>
            <Button
              size="lg"
              onClick={() => navigate(ROUTES.REQUIREMENTS)}
              className="w-full py-20"
            >
              {WELCOME.START_BUTTON}
            </Button>
            <span className="text-xs text-text-muted/40 mt-10 ">
              {APP.COPYRIGHT}
            </span>

          </div>
        </div>
      </PageTransition>
    </PageContainer>
  );
}
