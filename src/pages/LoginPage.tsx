import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/shared/Button";
import { Input } from "../components/shared/Input";
import { PageContainer } from "../components/layout/PageContainer";
import { PageTransition } from "../components/layout/PageTransition";
import { Logo } from "../components/shared/Logo";
import { ROUTES } from "../constants/routes";
import { LOGIN } from "../constants/text";
import { useAuthStore } from "../stores/auth-store";
import { isValidEmail, isValidPasscode } from "../utils/validation";

export function LoginPage() {
  const navigate = useNavigate();
  const { isLoggingIn, error, login, clearError } = useAuthStore();
  const [email, setEmail] = useState("");
  const [passcode, setPasscode] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{
    email?: string;
    passcode?: string;
  }>({});

  const validate = (): boolean => {
    const errors: { email?: string; passcode?: string } = {};

    if (!isValidEmail(email)) {
      errors.email = LOGIN.ERROR_INVALID_EMAIL;
    }
    if (!isValidPasscode(passcode)) {
      errors.passcode = LOGIN.ERROR_INVALID_PASSCODE;
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    clearError();

    if (!validate()) return;

    const response = await login({ email, passcode });

    if (response.success) {
      navigate(ROUTES.DASHBOARD);
    }
  };

  const handlePasscodeChange = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, LOGIN.PASSCODE_LENGTH);
    setPasscode(digits);
  };

  return (
    <PageContainer>
      <PageTransition isVisible className="flex-1 flex flex-col">
        <div className="flex-1 flex flex-col items-center justify-center px-12">
          <div className="flex flex-col items-center text-center w-full max-w-sm">
            <Logo size="md" className="mb-6" />
            <h1 className="text-2xl font-semibold tracking-tight text-text-primary">
              {LOGIN.TITLE}
            </h1>
            <p className="text-sm text-text-muted mt-2 mb-10">
              {LOGIN.DESCRIPTION}
            </p>

            <form onSubmit={handleSubmit} className="w-full space-y-5">
              <Input
                label={LOGIN.EMAIL_LABEL}
                type="email"
                placeholder={LOGIN.EMAIL_PLACEHOLDER}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={fieldErrors.email}
                autoComplete="email"
              />

              <Input
                label={LOGIN.PASSCODE_LABEL}
                type="text"
                inputMode="numeric"
                placeholder={LOGIN.PASSCODE_PLACEHOLDER}
                value={passcode}
                onChange={(e) => handlePasscodeChange(e.target.value)}
                error={fieldErrors.passcode}
                maxLength={LOGIN.PASSCODE_LENGTH}
                autoComplete="one-time-code"
              />

              {(error || fieldErrors.email || fieldErrors.passcode) && (
                <div className="text-sm text-danger bg-danger-muted rounded-[12px] px-4 py-3 text-left">
                  {error || LOGIN.ERROR_GENERIC}
                </div>
              )}

              <Button
                type="submit"
                className="w-full mt-1"
                size="lg"
                isLoading={isLoggingIn}
              >
                {LOGIN.SUBMIT_BUTTON}
              </Button>
            </form>
          </div>
        </div>
      </PageTransition>
    </PageContainer>
  );
}
