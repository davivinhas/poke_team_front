import { type ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "~/lib/utils";

interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
}

const Chip = forwardRef<HTMLButtonElement, ChipProps>(
  ({ active = false, className, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center h-8 rounded-full px-3 text-xs font-semibold transition-colors",
          active
            ? "bg-[#FFCB05] text-[#1A1918]"
            : "bg-[#EDECEA] text-[#1A1918] hover:bg-zinc-300",
          className,
        )}
        {...props}
      >
        {children}
      </button>
    );
  },
);
Chip.displayName = "Chip";

export { Chip };
export type { ChipProps };
