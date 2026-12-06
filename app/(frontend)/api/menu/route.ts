import { getComparisonsMenu, getSolutionsMenu } from "@/lib/pages/menu";

/**
 * GET /api/menu: the menus that come from the CMS ("Who it's for", and the
 * competitor pages under Resources) as JSON. Pages built before they could be
 * read (next build never uses the database) load them from here once, until
 * they regenerate with them in their HTML (components/Header.jsx).
 */
export async function GET() {
  const [solutionGroups, comparisons] = await Promise.all([getSolutionsMenu(), getComparisonsMenu()]);
  return Response.json(
    { solutionGroups, comparisons },
    { headers: { "Cache-Control": "public, max-age=60, s-maxage=300, stale-while-revalidate=600" } },
  );
}
