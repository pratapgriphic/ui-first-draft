import type { ContextMenuAction, ContextMenuLabel, ContextMenuSeparator } from "./types";
import { cn } from "../../utils/cn";

type ContextMenuItemProps = {
  entry: ContextMenuAction | ContextMenuLabel | ContextMenuSeparator;
  onClose: () => void;
};

function isSeparator(
  entry: ContextMenuAction | ContextMenuLabel | ContextMenuSeparator,
): entry is ContextMenuSeparator {
  return "separator" in entry;
}

function isLabel(
  entry: ContextMenuAction | ContextMenuLabel,
): entry is ContextMenuLabel {
  return entry.disabled === true;
}

export function ContextMenuItem({ entry, onClose }: ContextMenuItemProps) {
  if (isSeparator(entry)) {
    return <div className="h-px bg-border mx-2 my-1" />;
  }

  const label = (entry as ContextMenuAction | ContextMenuLabel).label;
  const isDisabled = isLabel(entry as ContextMenuAction | ContextMenuLabel);

  const handleClick = () => {
    if (isDisabled) return;
    (entry as ContextMenuAction).onClick?.();
    onClose();
  };

  return (
    <button
      type="button"
      className={cn(
        "w-full flex items-center px-3 py-2 text-sm text-left",
        "rounded-[12px]",
        "transition-colors duration-150",
        isDisabled
          ? "text-text-muted/50 cursor-default"
          : "text-text-secondary hover:bg-bg-interactive hover:text-text-primary cursor-pointer",
      )}
      disabled={isDisabled}
      onClick={handleClick}
      role="menuitem"
      tabIndex={-1}
    >
      {label}
    </button>
  );
}
