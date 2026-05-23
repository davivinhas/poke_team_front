import type { LucideIcon } from "lucide-react";
import { cn } from "~/lib/utils";

interface PillTabProps {
  icon: LucideIcon;
  label: string;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}

export function PillTab({
  icon: Icon,
  label,
  active = false,
  onClick,
  className,
}: PillTabProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex flex-1 flex-col items-center justify-center gap-1 rounded-[26px] h-full transition-colors",
        active
          ? "bg-[#2A75BB] text-white"
          : "text-[#A8A7A5] hover:bg-[#EDECEA]",
        className,
      )}
    >
      <Icon className="size-[18px]" aria-hidden="true" />
      <span className="text-[10px] font-semibold tracking-[0.5px]">
        {label}
      </span>
    </button>
  );
}

export type { PillTabProps };
