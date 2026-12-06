/**
 * The lead forms appear only once Plunk is configured (PLUNK_PUBLIC_KEY), so
 * the live site never shows a form that can only fail. Server only: pages
 * read it when they render.
 */
export const LEADS_ENABLED = Boolean(process.env.PLUNK_PUBLIC_KEY);
