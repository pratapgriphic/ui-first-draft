import { useCallback, useEffect, useRef, useState } from "react";
import type { ContextMenuEntry, ContextMenuProviderProps } from "./types";
import { PulseContextMenu } from "./PulseContextMenu";

export const DEFAULT_CONTEXT_MENU_ENTRIES: ContextMenuEntry[] = [
  {
    id: "pulse-brand",
    label: "Pulse",
    disabled: true,
  },
];

export function ContextMenuProvider({
  children,
  entries = DEFAULT_CONTEXT_MENU_ENTRIES,
}: ContextMenuProviderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const menuRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    setIsOpen(false);
  }, []);

  const handleContextMenu = useCallback(
    (e: MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();

      setPosition({ x: e.clientX, y: e.clientY });
      requestAnimationFrame(() => {
        setIsOpen(true);
      });
    },
    [],
  );

  const handleDocumentMouseDown = useCallback(
    (e: MouseEvent) => {
      if (!isOpen) return;

      const target = e.target as Node;
      if (menuRef.current && !menuRef.current.contains(target)) {
        close();
      }
    },
    [isOpen, close],
  );

  useEffect(() => {
    document.addEventListener("contextmenu", handleContextMenu, { capture: true });
    document.addEventListener("mousedown", handleDocumentMouseDown, true);

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu, { capture: true });
      document.removeEventListener("mousedown", handleDocumentMouseDown, true);
    };
  }, [handleContextMenu, handleDocumentMouseDown]);

  return (
    <>
      {children}
      <PulseContextMenu
        ref={menuRef}
        isOpen={isOpen}
        position={position}
        entries={entries}
        onClose={close}
      />
    </>
  );
}
