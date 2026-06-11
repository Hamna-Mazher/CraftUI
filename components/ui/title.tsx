import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface Props {
  children: ReactNode;
  className?: string;
}

export default function Title({
  children,
  className,
}: Props) {
  return (
    <h2
      className={cn(
        "text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl",
        className
      )}
    >
      {children}
    </h2>
  );
}