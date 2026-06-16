import { create } from "zustand";
import type { ScanState, ScanProgress, ScanResult, ScanActivityEvent } from "../types/scan";

interface ScanStore extends ScanState {
  startScan: () => void;
  updateProgress: (progress: ScanProgress) => void;
  addActivity: (event: ScanActivityEvent) => void;
  completeScan: (result: ScanResult) => void;
  reset: () => void;
}

const initialState: ScanState = {
  isScanning: false,
  isComplete: false,
  progress: null,
  result: null,
  activity: [],
};

export const useScanStore = create<ScanStore>((set) => ({
  ...initialState,

  startScan: () =>
    set({
      isScanning: true,
      isComplete: false,
      progress: null,
      result: null,
      activity: [],
    }),

  updateProgress: (progress) => set({ progress }),

  addActivity: (event) =>
    set((state) => ({
      activity: [...state.activity, event].slice(-100),
    })),

  completeScan: (result) =>
    set({
      isScanning: false,
      isComplete: true,
      result,
    }),

  reset: () => set(initialState),
}));
