import type { Emphasised } from "@/content/featurePages";

/** Styles shared across pages, from the Brand Identity 2026 type scale. */
/** H6: tracked uppercase micro-label above a heading. */
export const EYEBROW = "font-sans text-xs font-semibold uppercase leading-5 tracking-[0.08em]";
/** H2: bold, the guide's 32pt, no letter-spacing. */
export const H2 = "text-balance font-sans text-[2rem] font-bold leading-[1.2] md:text-[2.75rem] md:leading-[1.16]";
/** H3: semibold, the guide's 22pt, for cards and sub-sections. */
export const H3 = "text-balance font-sans text-xl font-semibold leading-[1.36] md:text-2xl";
/** Body copy: #555555, 1.55 line-height, at most 75 characters a line. */
export const BODY = "max-w-[75ch] font-sans text-base leading-[1.55] text-gray-600";
export const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2";
/** Outer width of the full-bleed panels (hero, ledger band): the page edge less a 12-16px gutter. */
export const PANEL_WIDTH = "mx-auto max-w-[88rem]";

/** The two dark surfaces (Brand Black and Brand Green) and the light green used for emphasis on black. */
export const DARK_BG = "bg-ink";
export const DEEP_GREEN_BG = "bg-primary";
export const ON_DARK_ACCENT = "text-brand-500";

/** A headline with its `emphasis` in brand green (or `emphasisClassName`); the text itself is unchanged. */
export function EmphasisedText({
  value,
  emphasisClassName = "text-primary",
}: {
  value: Emphasised;
  emphasisClassName?: string;
}) {
  const at = value.text.indexOf(value.emphasis);
  if (at < 0) return <>{value.text}</>;
  return (
    <>
      {value.text.slice(0, at)}
      <span className={emphasisClassName}>{value.emphasis}</span>
      {value.text.slice(at + value.emphasis.length)}
    </>
  );
}
