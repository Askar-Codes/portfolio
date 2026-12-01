/**
 * Tiny class-name helper — no extra dependency.
 * Falsy values are skipped, so conditional classes stay readable:
 *
 * cn("base", isActive && "active")
 */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/** Turns "https://github.com/user/" into "github.com/user" for display. */
export function displayUrl(url: string) {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

/** Turns "https://t.me/username" into "@username" for display. */
export function displayTelegram(url: string) {
  const handle = url
    .replace(/^https?:\/\/(?:t\.me|telegram\.me)\//, "")
    .replace(/\/$/, "");

  return handle ? `@${handle}` : "";
}
