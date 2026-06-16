import type { ReactNode } from "react";

export interface ContextMenuAction {
  id: string;
  label: string;
  disabled?: boolean;
  onClick?: () => void;
}

export interface ContextMenuSeparator {
  id: string;
  separator: true;
}

export interface ContextMenuLabel {
  id: string;
  label: string;
  disabled: true;
}

export type ContextMenuEntry = ContextMenuAction | ContextMenuSeparator | ContextMenuLabel;

export interface ContextMenuPosition {
  x: number;
  y: number;
}

export interface ContextMenuState {
  isOpen: boolean;
  position: ContextMenuPosition;
  entries: ContextMenuEntry[];
}

export interface ContextMenuProviderProps {
  children: ReactNode;
  entries?: ContextMenuEntry[];
}
