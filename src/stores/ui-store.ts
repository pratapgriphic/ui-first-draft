import { create } from "zustand";

interface UiState {
  isSplashComplete: boolean;
  hasAcceptedRequirements: boolean;
  setSplashComplete: () => void;
  setRequirementsAccepted: () => void;
  reset: () => void;
}

export const useUiStore = create<UiState>((set) => ({
  isSplashComplete: false,
  hasAcceptedRequirements: false,
  setSplashComplete: () => set({ isSplashComplete: true }),
  setRequirementsAccepted: () => set({ hasAcceptedRequirements: true }),
  reset: () =>
    set({
      isSplashComplete: false,
      hasAcceptedRequirements: false,
    }),
}));
