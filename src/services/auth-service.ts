import type { LoginRequest, LoginResponse } from "../types/auth";
import type { ApiResponse } from "../types/common";
import { tauriService } from "./tauri-service";

const MOCK_DELAY_MS = 800;

export const authService = {
  async login(request: LoginRequest): Promise<ApiResponse<LoginResponse>> {
    await new Promise((r) => setTimeout(r, MOCK_DELAY_MS));

    const response = await tauriService.invoke<LoginResponse>("login", {
      email: request.email,
      passcode: request.passcode,
    });

    if (!response.success) {
      return response;
    }

    return {
      success: true,
      data: {
        token: "mock-token-pulse-" + Date.now(),
        candidateId: "CAND-" + Math.random().toString(36).substring(2, 8).toUpperCase(),
        name: "Alex Chen",
        email: request.email,
      },
    };
  },

  async logout(): Promise<ApiResponse<void>> {
    return tauriService.invoke("logout");
  },
};
