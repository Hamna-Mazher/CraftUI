import { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  loading?: boolean;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  loading = false,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-300 active:scale-95 focus:outline-none focus:ring-2 focus:ring-blue-500",

        variant === "primary" &&
          "bg-blue-600 text-white hover:bg-blue-700",

        variant === "secondary" &&
          "bg-zinc-800 text-white hover:bg-zinc-700",

        variant === "outline" &&
          "border border-zinc-700 hover:bg-zinc-900",

        size === "sm" && "h-10 px-4 text-sm",

        size === "md" && "h-12 px-6",

        size === "lg" && "h-14 px-8 text-lg",

        fullWidth && "w-full",

        loading && "pointer-events-none opacity-70",

        className
      )}
      {...props}
    >
      {loading ? "Loading..." : children}
    </button>
  );
}