import { useEffect, useRef, useCallback, useState, forwardRef } from "react";
import type { ContextMenuEntry, ContextMenuPosition } from "./types";
import { ContextMenuItem } from "./ContextMenuItem";

interface PulseContextMenuProps {
  isOpen: boolean;
  position: ContextMenuPosition;
  entries: ContextMenuEntry[];
  onClose: () => void;
}

function clampPosition(
  x: number,
  y: number,
  menuWidth: number,
  menuHeight: number,
): ContextMenuPosition {
  const padding = 12;
  const maxX = window.innerWidth - menuWidth - padding;
  const maxY = window.innerHeight - menuHeight - padding;
  return {
    x: Math.min(Math.max(x, padding), maxX),
    y: Math.min(Math.max(y, padding), maxY),
  };
}

export const PulseContextMenu = forwardRef<HTMLDivElement, PulseContextMenuProps>(
  function PulseContextMenu({ isOpen, position, entries, onClose }, ref) {
    const internalRef = useRef<HTMLDivElement>(null);
    const menuRef = (ref as React.RefObject<HTMLDivElement>) || internalRef;
    const [clampedPos, setClampedPos] = useState(position);

    useEffect(() => {
      if (!isOpen || !menuRef.current) {
        setClampedPos(position);
        return;
      }

      const rect = menuRef.current.getBoundingClientRect();
      setClampedPos(clampPosition(position.x, position.y, rect.width, rect.height));
    }, [isOpen, position, menuRef]);

    const handleKeyDown = useCallback(
      (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          onClose();
        }
      },
      [onClose],
    );

    useEffect(() => {
      if (!isOpen) return;

      document.addEventListener("keydown", handleKeyDown);

      requestAnimationFrame(() => {
        menuRef.current?.focus();
      });

      return () => {
        document.removeEventListener("keydown", handleKeyDown);
      };
    }, [isOpen, handleKeyDown, menuRef]);

    if (!isOpen) return null;

    return (
      <div
        ref={menuRef}
        role="menu"
        tabIndex={-1}
        className="fixed z-[100] min-w-[160px] bg-white border border-border rounded-[16px] py-2 px-1.5 shadow-[0_4px_20px_rgba(0,0,0,0.08)] animate-context-menu-in"
        style={{
          left: clampedPos.x,
          top: clampedPos.y,
        }}
      >
        <div className="space-y-0.5">
          {entries.map((entry) => (
            <ContextMenuItem key={entry.id} entry={entry} onClose={onClose} />
          ))}
        </div>
      </div>
    );
  },
);
