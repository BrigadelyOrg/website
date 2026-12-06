import { revalidatePath, revalidateTag } from "next/cache";

/** The cached "Who it's for" menu query carries this tag (lib/pages/menu.ts). */
export const SOLUTIONS_MENU_CACHE_TAG = "solutions-menu";

/**
 * Expires the cached menu and regenerates every page, since every page's
 * header shows it. Called when the menu setting or any solution page changes.
 */
export function revalidateSolutionsMenu(): void {
  try {
    revalidateTag(SOLUTIONS_MENU_CACHE_TAG, { expire: 0 });
    revalidatePath("/", "layout");
  } catch {
    // Outside a Next.js request (Payload CLI scripts) there is no cache to expire.
  }
}
