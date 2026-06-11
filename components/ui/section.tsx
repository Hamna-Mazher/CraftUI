import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface Props {
  children: ReactNode;
  className?: string;
}

export default function Section({
  children,
  className,
}: Props) {
  return (
    <section
      className={cn(
        "py-16 sm:py-20 lg:py-28",
        className
      )}
    >
      {children}
    </section>
  );
}