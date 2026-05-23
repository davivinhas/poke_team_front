import {
  type ForwardRefExoticComponent,
  type InputHTMLAttributes,
  type RefAttributes,
  forwardRef,
} from "react";
import { cn } from "~/lib/utils";
import { InputRoot } from "./input-root";
import { InputIcon } from "./input-icon";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {}

const _Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          "flex-1 bg-transparent text-sm font-medium text-zinc-900 placeholder:text-zinc-400 outline-none",
          className,
        )}
        {...props}
      />
    );
  },
);
_Input.displayName = "Input";

type InputCompound = ForwardRefExoticComponent<InputProps & RefAttributes<HTMLInputElement>> & {
  Root: typeof InputRoot;
  Icon: typeof InputIcon;
};

const Input = _Input as InputCompound;
Input.Root = InputRoot;
Input.Icon = InputIcon;

export { Input };
export type { InputProps };
