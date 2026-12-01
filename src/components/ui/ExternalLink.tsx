import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type ExternalLinkProps = {
  href: string;
  label: string;
  /** Tooltip and screen-reader text used when there is no link yet. */
  unavailableLabel: string;
  icon: LucideIcon;
  className?: string;
};

/**
 * Renders a real link when a URL exists, and a muted, non-interactive
 * placeholder when it does not. This keeps the site honest: no `href="#"` and
 * no broken links while project URLs are still empty.
 */
export function ExternalLink({
  href,
  label,
  unavailableLabel,
  icon: Icon,
  className,
}: ExternalLinkProps) {
  if (!href) {
    return (
      <span
        className={cn(
          "inline-flex cursor-not-allowed items-center gap-2 text-sm text-muted",
          className,
        )}
        title={unavailableLabel}
      >
        <Icon size={15} aria-hidden="true" />
        {label}
        <span className="sr-only">({unavailableLabel})</span>
      </span>
    );
  }

  const isHttp = /^https?:\/\//.test(href);

  return (
    <a
      href={href}
      {...(isHttp ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "inline-flex items-center gap-2 text-sm text-muted transition-colors duration-200 hover:text-ink",
        className,
      )}
    >
      <Icon size={15} aria-hidden="true" />
      {label}
    </a>
  );
}
