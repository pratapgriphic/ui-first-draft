import { useEffect, useRef } from "react";
import { useInterviewStore } from "../stores/interview-store";
import { getSecurityService } from "../services/security-service";
import { SECURITY_CONFIG, SECURITY_STATUS_LABEL } from "../constants/security";

export function useInterviewSecurity(): { label: string } {
  const status = useInterviewStore((s) => s.status);
  const prevStatusRef = useRef(status);

  useEffect(() => {
    const service = getSecurityService();
    const prev = prevStatusRef.current;
    prevStatusRef.current = status;

    if (status === "active" && prev !== "active") {
      service.enable(SECURITY_CONFIG);
    }

    if (status === "completed" && prev !== "completed") {
      service.disable();
    }

    return () => {
      if (status === "active") {
        service.disable();
      }
    };
  }, [status]);

  return { label: SECURITY_STATUS_LABEL };
}
