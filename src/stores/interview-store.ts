import { create } from "zustand";
import type { InterviewState, MonitoringEvent } from "../types/interview";

interface InterviewStore extends InterviewState {
  monitoringEvents: MonitoringEvent[];
  setReady: () => void;
  startInterview: () => void;
  tick: () => void;
  completeInterview: () => void;
  addMonitoringEvent: (event: MonitoringEvent) => void;
  reset: () => void;
}

const initialState: InterviewState & { monitoringEvents: MonitoringEvent[] } = {
  status: "not_started",
  scanResult: null,
  startTime: null,
  elapsedSeconds: 0,
  durationSeconds: 10800,
  monitoringEvents: [],
};

export const useInterviewStore = create<InterviewStore>((set) => ({
  ...initialState,

  setReady: () => set({ status: "ready" }),

  startInterview: () =>
    set({
      status: "active",
      startTime: new Date().toISOString(),
      elapsedSeconds: 0,
    }),

  tick: () =>
    set((state) => ({
      elapsedSeconds: state.elapsedSeconds + 1,
    })),

  completeInterview: () =>
    set({
      status: "completed",
    }),

  addMonitoringEvent: (event) =>
    set((state) => ({
      monitoringEvents: [...state.monitoringEvents, event].slice(-100),
    })),

  reset: () => set(initialState),
}));
