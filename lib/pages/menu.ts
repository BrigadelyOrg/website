import config from "@payload-config";
import { unstable_cache } from "next/cache";
import { getPayload } from "payload";

import type { NavGroup, NavItem } from "@/content/navigation";

import { BLOG_CACHE_TAG } from "../blog/cache";
import { SOLUTIONS_MENU_CACHE_TAG } from "./menu-cache";
import { getComparisonCards } from "./queries";

const fetchMenu = unstable_cache(
  async (): Promise<NavGroup[]> => {
    const payload = await getPayload({ config });
    const menu = await payload.findGlobal({ slug: "solutions-menu", depth: 1 });
    return (menu.groups ?? [])
      .map((group) => ({
        heading: group.heading,
        items: (group.pages ?? [])
          .filter((page) => typeof page === "object" && page !== null && page.status === "published")
          .map((page) => {
            const solution = page as Exclude<typeof page, number>;
            return {
              name: solution.menu?.label?.trim() || solution.title,
              href: `/solutions/${solution.slug}`,
              subtitle: solution.menu?.subtitle?.trim() || null,
            };
          }),
      }))
      .filter((group) => group.items.length > 0);
  },
  ["pages", "solutions-menu"],
  // Saving the menu or a solution page expires this at once; the 10 minutes are a safety net.
  { tags: [SOLUTIONS_MENU_CACHE_TAG, BLOG_CACHE_TAG], revalidate: 600 },
);

/**
 * The "Who it's for" menu: the groups in Website pages → Who it's for menu, with their
 * published solution pages in order. Empty groups are left out, and with no
 * published pages at all the header keeps its plain "Who it's for" link.
 *
 * `next build` must never need the database, so during the build this returns
 * nothing; every page regenerates within 10 minutes (and at once when the menu
 * or a solution page is saved), which fills the menu in. A database error also
 * gives an empty menu rather than a broken page.
 */
export async function getSolutionsMenu(): Promise<NavGroup[]> {
  if (process.env.NEXT_PHASE === "phase-production-build") return [];
  try {
    return await fetchMenu();
  } catch (error) {
    console.error("menu: could not load the Who it's for menu", error);
    return [];
  }
}

/** The published competitor pages, as links for the Resources menu. Empty during the build or on a database error, like the menu above. */
export async function getComparisonsMenu(): Promise<NavItem[]> {
  if (process.env.NEXT_PHASE === "phase-production-build") return [];
  try {
    return (await getComparisonCards()).map(({ title, slug }) => ({ name: title, href: `/switch/${slug}` }));
  } catch (error) {
    console.error("menu: could not load the competitor pages", error);
    return [];
  }
}
