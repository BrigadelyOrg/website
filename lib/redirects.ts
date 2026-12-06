import config from "@payload-config";
import { unstable_cache } from "next/cache";
import { getPayload } from "payload";

import { REDIRECTS_CACHE_TAG } from "./redirects-cache";

const lookup = unstable_cache(
  async (path: string): Promise<string | null> => {
    const payload = await getPayload({ config });
    const { docs } = await payload.find({
      collection: "redirects",
      where: { from: { equals: path } },
      limit: 1,
      depth: 0,
      select: { to: true },
    });
    return docs[0]?.to ?? null;
  },
  ["redirect-lookup"],
  // Saving a redirect in /admin expires this straight away; the hour is a safety net.
  { tags: [REDIRECTS_CACHE_TAG], revalidate: 3600 },
);

/**
 * Where an old path should go, from the CMS's Redirects collection, or null.
 * Only called once a request has found no page, so live pages never wait on it.
 * If the database can't be reached, the visitor gets the normal 404.
 */
export async function findRedirect(path: string): Promise<string | null> {
  try {
    return await lookup(path);
  } catch (error) {
    console.error("redirects: lookup failed", error);
    return null;
  }
}
