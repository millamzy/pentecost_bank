import * as React from "react";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
    size?: "sm" | "md" | "lg" | "icon";
    isLoading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "md", isLoading, children, disabled, ...props }, ref) => {
        const variants = {
            primary: "bg-primary-600 text-white hover:bg-primary-700 shadow-sm active:scale-95",
            secondary: "bg-primary-100 text-primary-900 hover:bg-primary-200 active:scale-95",
            outline: "border border-neutral-200 bg-transparent hover:bg-neutral-100 text-neutral-900 active:scale-95 dark:border-neutral-700 dark:text-neutral-100 dark:hover:bg-neutral-800",
            ghost: "bg-transparent hover:bg-neutral-100 text-neutral-900 active:scale-95 dark:text-neutral-100 dark:hover:bg-neutral-800",
            danger: "bg-red-500 text-white hover:bg-red-600 shadow-sm active:scale-95",
        };

        const sizes = {
            sm: "h-8 px-3 text-sm",
            md: "h-11 px-5 text-base",
            lg: "h-14 px-8 text-lg font-medium",
            icon: "h-10 w-10 p-2",
        };

        return (
            <button
                className={cn(
                    "inline-flex items-center justify-center rounded-xl font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 disabled:opacity-50 disabled:pointer-events-none",
                    variants[variant],
                    sizes[size],
                    className
                )}
                ref={ref}
                disabled={isLoading || disabled}
                {...props}
            >
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {children}
            </button>
        );
    }
);
Button.displayName = "Button";

export { Button };
