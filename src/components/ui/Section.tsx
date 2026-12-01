import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionProps = {
  id: string;
  /** Id of the heading inside the section, used by aria-labelledby. */
  labelledBy?: string;
  className?: string;
  children: ReactNode;
};

/**
 * One page section with consistent spacing and a hairline separator.
 * `scroll-mt-24` keeps the sticky header from covering the heading
 * when a navigation link jumps here.
 */
export function Section({ id, labelledBy, className, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        "scroll-mt-24 border-t border-line/70 py-20 sm:py-28",
        className,
      )}
    >
      {children}
    </section>
  );
}
