import type { ReactNode } from "react";
import { cn } from "~/lib/utils";

interface PillRootProps {
  children: ReactNode;
  className?: string;
}

export function PillRoot({ children, className }: PillRootProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-1 rounded-[36px] border border-[#D1D0CD] bg-[#FAFAF8] p-1 h-[62px] w-full",
        className,
      )}
    >
      {children}
    </div>
  );
}

export type { PillRootProps };
