import type { SecurityConfig, SecurityStatus } from "../types/security";

type EventHandler = (event: Event) => void;

interface ListenerEntry {
  target: EventTarget;
  type: string;
  handler: EventHandler;
  capture: boolean;
}

function isMetaKey(e: KeyboardEvent): boolean {
  return e.metaKey || e.ctrlKey;
}

export function createSecurityService() {
  let active = false;
  let status: SecurityStatus = "inactive";
  const listeners: ListenerEntry[] = [];

  function addListener(
    target: EventTarget,
    type: string,
    handler: EventHandler,
    capture: boolean,
  ): void {
    target.addEventListener(type, handler, capture);
    listeners.push({ target, type, handler, capture });
  }

  function removeAllListeners(): void {
    for (const entry of listeners) {
      entry.target.removeEventListener(entry.type, entry.handler, entry.capture);
    }
    listeners.length = 0;
  }

  function handleContextMenu(e: Event): void {
    e.preventDefault();
    e.stopPropagation();
  }

  function handleKeyDown(e: KeyboardEvent): void {
    const meta = isMetaKey(e);
    const shift = e.shiftKey;
    const alt = e.altKey;
    const key = e.key.toLowerCase();

    if (key === "f12") {
      e.preventDefault();
      e.stopPropagation();
      return;
    }

    if (meta && shift && (key === "i" || key === "j" || key === "c")) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }

    if (meta && alt && (key === "i" || key === "j" || key === "c")) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }

    if (key === "f5") {
      e.preventDefault();
      e.stopPropagation();
      return;
    }

    if (meta && key === "r") {
      e.preventDefault();
      e.stopPropagation();
      return;
    }

    if (meta && (key === "=" || key === "+" || key === "-" || key === "0")) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }

    if (alt && (key === "arrowleft" || key === "arrowright")) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
  }

  function handleDragEnter(e: Event): void {
    e.preventDefault();
    e.stopPropagation();
  }

  function handleDragOver(e: Event): void {
    e.preventDefault();
    e.stopPropagation();
  }

  function handleDrop(e: Event): void {
    e.preventDefault();
    e.stopPropagation();
  }

  function enable(config: SecurityConfig): void {
    if (active) return;
    active = true;
    status = "active";

    if (config.disableContextMenu) {
      addListener(document, "contextmenu", handleContextMenu, true);
    }

    if (config.disableDevToolsShortcuts || config.disableReload || config.disableZoom || config.disableNavigation) {
      addListener(document, "keydown", handleKeyDown as EventHandler, true);
    }

    if (config.disableDragDrop) {
      addListener(document, "dragenter", handleDragEnter, true);
      addListener(document, "dragover", handleDragOver, true);
      addListener(document, "drop", handleDrop, true);
    }

    if (config.disableTextSelection) {
      document.body.style.userSelect = "none";
      document.body.style.webkitUserSelect = "none";
    }
  }

  function disable(): void {
    if (!active) return;
    active = false;
    status = "inactive";

    removeAllListeners();

    document.body.style.userSelect = "";
    document.body.style.webkitUserSelect = "";
  }

  function getStatus(): SecurityStatus {
    return status;
  }

  return { enable, disable, getStatus };
}

export type SecurityService = ReturnType<typeof createSecurityService>;

let singleton: SecurityService | null = null;

export function getSecurityService(): SecurityService {
  if (!singleton) {
    singleton = createSecurityService();
  }
  return singleton;
}
