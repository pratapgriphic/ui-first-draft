import { create } from "zustand";
import type { AuthState, LoginRequest, LoginResponse } from "../types/auth";
import type { ApiResponse } from "../types/common";

interface AuthStore extends AuthState {
  isLoggingIn: boolean;
  error: string | null;
  login: (request: LoginRequest) => Promise<ApiResponse<LoginResponse>>;
  logout: () => void;
  clearError: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  isAuthenticated: false,
  isLoggingIn: false,
  token: null,
  candidateId: null,
  name: null,
  email: null,
  error: null,

  login: async (request: LoginRequest) => {
    set({ isLoggingIn: true, error: null });

    try {
      const { authService } = await import("../services/auth-service");
      const response = await authService.login(request);

      if (response.success) {
        set({
          isAuthenticated: true,
          isLoggingIn: false,
          token: response.data.token,
          candidateId: response.data.candidateId,
          name: response.data.name,
          email: response.data.email,
          error: null,
        });
      } else {
        set({ isLoggingIn: false, error: response.error });
      }

      return response;
    } catch {
      set({ isLoggingIn: false, error: "An unexpected error occurred." });
      return { success: false, error: "An unexpected error occurred." };
    }
  },

  logout: () =>
    set({
      isAuthenticated: false,
      token: null,
      candidateId: null,
      name: null,
      email: null,
      error: null,
    }),

  clearError: () => set({ error: null }),
}));
