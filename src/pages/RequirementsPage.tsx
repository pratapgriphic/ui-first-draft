import { useNavigate } from "react-router-dom";
import { Button } from "../components/shared/Button";
import { PageContainer } from "../components/layout/PageContainer";
import { PageTransition } from "../components/layout/PageTransition";
import { ROUTES } from "../constants/routes";
import { REQUIREMENTS } from "../constants/text";
import { useUiStore } from "../stores/ui-store";
import { REQUIREMENT_ICONS } from "../components/shared/RequirementsIcons";

export function RequirementsPage() {
  const navigate = useNavigate();
  const setRequirementsAccepted = useUiStore((s) => s.setRequirementsAccepted);

  const handleAccept = () => {
    setRequirementsAccepted();
    navigate(ROUTES.LOGIN);
  };

  return (
    <PageContainer>
      <PageTransition isVisible className="flex-1 flex flex-col">
        <div className="flex-1 flex flex-col">
          <div className="flex-1 w-full max-w-[960px] mx-auto flex flex-col px-16 py-16">
            <header className="mb-16">
              <div className="text-[11px] font-medium tracking-[0.08em] uppercase text-text-muted mb-6">
                Security Requirements
              </div>

              <h1 className="text-[48px] font-bold tracking-tight text-text-primary leading-[1.1] mb-4">
                {REQUIREMENTS.TITLE}
              </h1>

              <p className="text-sm text-text-muted leading-relaxed max-w-xl">
                {REQUIREMENTS.DESCRIPTION}
              </p>
            </header>

            <div className="flex-1 overflow-y-auto -mx-6 px-6">
              <div className="space-y-3">
                {REQUIREMENTS.ITEMS.map((item, index) => {
                  const Icon = REQUIREMENT_ICONS[item.icon];
                  return (
                    <div
                      key={index}
                      className="flex items-start gap-5 px-6 py-5 rounded-[16px] bg-white border border-border/70 hover:border-border-hover transition-all duration-200"
                      style={{
                        animation: `item-enter 0.3s ease-out ${index * 0.06}s both`,
                      }}
                    >
                      <div className="flex items-center justify-center w-10 h-10 rounded-[12px] bg-bg-interactive shrink-0 text-text-muted">
                        {Icon ? <Icon /> : <span className="text-lg">•</span>}
                      </div>
                      <div className="min-w-0 pt-0.5">
                        <h3 className="text-[15px] font-semibold text-text-primary mb-0.5">
                          {item.title}
                        </h3>
                        <p className="text-[13px] text-text-muted leading-relaxed max-w-xl">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <footer className="mt-12 pt-8 border-t border-border">
              <div className="flex items-center justify-between">
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => navigate(ROUTES.WELCOME)}
                >
                  Back
                </Button>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-text-muted">
                    By continuing you agree to the requirements
                  </span>
                  <Button
                    size="lg"
                    onClick={handleAccept}
                  >
                    Accept &amp; Continue
                  </Button>
                </div>
              </div>
            </footer>
          </div>
        </div>
      </PageTransition>
    </PageContainer>
  );
}
