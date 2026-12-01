import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Small monospace chip used for technologies and categories. */
export function Tag({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-line bg-surface px-2 py-1",
        "font-mono text-[11px] leading-none text-muted",
        "transition-colors duration-200 hover:border-accent/40 hover:text-ink",
        className,
      )}
    >
      {children}
    </span>
  );
}
