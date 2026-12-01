import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  /** Two-digit number shown before the label, e.g. "01". */
  index: string;
  label: string;
  title: string;
  description?: string;
  /** Applied to the <h2> so a parent <section> can reference it. */
  id?: string;
  className?: string;
};

/**
 * The small "01 — About" line plus the section title.
 * Reused by every section so the vertical rhythm stays identical.
 */
export function SectionHeading({
  index,
  label,
  title,
  description,
  id,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
        <span className="text-accent">{index}</span>
        <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
        <span>{label}</span>
      </p>

      <h2
        id={id}
        className="mt-5 text-balance text-3xl font-medium tracking-tight text-ink sm:text-4xl"
      >
        {title}
      </h2>

      {description ? (
        <p className="mt-4 text-pretty text-[15px] leading-relaxed text-muted sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}
