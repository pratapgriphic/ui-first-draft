import { invoke } from "@tauri-apps/api/core";
import type { ApiResponse } from "../types/common";

export const tauriService = {
  async invoke<T>(command: string, args?: Record<string, unknown>): Promise<ApiResponse<T>> {
    try {
      const data = await invoke<T>(command, args);
      return { success: true, data };
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown error";
      return { success: false, error: message };
    }
  },

  async closeApplication(): Promise<void> {
    try {
      await invoke("close_application");
    } catch {
      // Silently fail - application may close anyway
    }
  },
};
