import { revalidateTag } from "next/cache";

/** Every cached redirect lookup carries this tag (lib/redirects.ts). */
export const REDIRECTS_CACHE_TAG = "redirects";

/** Expires cached redirect lookups. Called from the Redirects collection's hooks. */
export function revalidateRedirectsCache(): void {
  try {
    revalidateTag(REDIRECTS_CACHE_TAG, { expire: 0 });
  } catch {
    // Outside a Next.js request (Payload CLI scripts) there is no cache to expire.
  }
}
