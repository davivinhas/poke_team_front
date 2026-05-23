import { type ForwardRefExoticComponent, type HTMLAttributes, type RefAttributes, forwardRef } from "react";
import { cn } from "~/lib/utils";
import { PillRoot } from "./Root";
import { PillTab } from "./Tab";

interface PillProps extends HTMLAttributes<HTMLDivElement> {}

const _Pill = forwardRef<HTMLDivElement, PillProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "flex items-center gap-1 rounded-[36px] border border-[#D1D0CD] bg-[#FAFAF8] p-1 h-[62px] w-full",
          className,
        )}
        {...props}
      >
        {children}
      </div>
    );
  },
);
_Pill.displayName = "Pill";

type PillCompound = ForwardRefExoticComponent<PillProps & RefAttributes<HTMLDivElement>> & {
  Root: typeof PillRoot;
  Tab: typeof PillTab;
};

const Pill = _Pill as PillCompound;
Pill.Root = PillRoot;
Pill.Tab = PillTab;

export { Pill };
export type { PillProps };
