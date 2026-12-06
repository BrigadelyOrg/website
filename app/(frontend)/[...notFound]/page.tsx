import { notFound, permanentRedirect } from "next/navigation";

import { findRedirect } from "@/lib/redirects";

type Props = { params: Promise<{ notFound: string[] }> };

// With two root layouts, (frontend) and (payload), there is no app-wide layout,
// so a URL matching no route would get Next's unstyled default 404. Catching it
// here renders (frontend)/not-found.tsx inside the site Header and Footer instead.
// Every real route (/admin, /api/*, /blog, ...) outranks this catch-all.
//
// Before the 404, the path is checked against the CMS's Redirects collection.
export default async function UnmatchedRoute({ params }: Props): Promise<never> {
  const { notFound: segments } = await params;
  const destination = await findRedirect(`/${segments.map(encodeURIComponent).join("/")}`);
  if (destination) permanentRedirect(destination);
  notFound();
}
