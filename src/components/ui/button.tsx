import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-full text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-r from-[#ff7a18] via-[#ff9a3c] to-[#38bdf8] px-5 py-3 text-white shadow-[0_18px_60px_rgba(255,122,24,0.32)] hover:-translate-y-0.5 hover:shadow-[0_25px_70px_rgba(56,189,248,0.26)]",
        secondary:
          "bg-card px-5 py-3 text-foreground backdrop-blur-xl border border-white/15 hover:border-white/25 hover:bg-white/10",
        ghost: "px-4 py-2 text-foreground/80 hover:bg-white/10 hover:text-foreground",
        danger:
          "bg-red-500/15 px-5 py-3 text-red-200 border border-red-500/30 hover:bg-red-500/20",
      },
      size: {
        default: "h-11",
        sm: "h-9 px-4",
        lg: "h-12 px-6 text-base",
        icon: "h-10 w-10 rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button ref={ref} className={cn(buttonVariants({ variant, size, className }))} {...props} />
  )
);
Button.displayName = "Button";

export { Button, buttonVariants };
