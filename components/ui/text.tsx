import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface Props {
  children: ReactNode;
  className?: string;
}

export default function Text({
  children,
  className,
}: Props) {
  return (
    <p
      className={cn(
        "leading-8 text-zinc-400",
        className
      )}
    >
      {children}
    </p>
  );
}