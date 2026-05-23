import { cn } from "~/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center h-7 rounded-full px-2.5 text-[10px] font-semibold",
        className,
      )}
    >
      {children}
    </span>
  );
}
