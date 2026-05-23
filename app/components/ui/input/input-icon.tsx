import type { LucideIcon } from "lucide-react";
import { cn } from "~/lib/utils";

interface InputIconProps {
  icon: LucideIcon;
  className?: string;
}

export function InputIcon({ icon: Icon, className }: InputIconProps) {
  return (
    <Icon
      className={cn("size-[18px] shrink-0", className)}
      aria-hidden="true"
    />
  );
}

export type { InputIconProps };
