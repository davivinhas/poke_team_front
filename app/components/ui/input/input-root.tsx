import type { ReactNode } from "react";
import { cn } from "~/lib/utils";

type InputVariant = "outline" | "ghost" | "filled";

interface InputRootProps {
  children: ReactNode;
  variant?: InputVariant;
  className?: string;
}

const variantStyles: Record<InputVariant, string> = {
  outline:
    "border border-[#E5E4E1] bg-white focus-within:border-blue-500",
  ghost: "border-transparent bg-transparent",
  filled: "border-transparent bg-zinc-100 focus-within:bg-zinc-50",
};

export function InputRoot({ children, variant = "outline", className }: InputRootProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-xl px-3 h-11 w-full transition-colors",
        variantStyles[variant],
        className,
      )}
    >
      {children}
    </div>
  );
}

export type { InputRootProps, InputVariant };
