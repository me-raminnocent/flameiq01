import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "flex h-12 w-full rounded-2xl border border-white/12 bg-white/6 px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-foreground/35 focus:border-sky-400/45 focus:bg-white/10 focus:shadow-[0_0_0_4px_rgba(56,189,248,0.15)]",
        className
      )}
      {...props}
    />
  )
);
Input.displayName = "Input";

export { Input };
