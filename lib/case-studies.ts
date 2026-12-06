import config from "@payload-config";
import { unstable_cache } from "next/cache";
import { getPayload } from "payload";

import { toImage } from "./blog/queries";
import type { BlogImage } from "./blog/types";
import { CASE_STUDIES_CACHE_TAG } from "./case-studies-cache";

export type Testimonial = {
  id: number;
  customer: string;
  logo: BlogImage | null;
  quote: string;
  author: string;
  role: string | null;
  outcome: string | null;
};

const fetchTestimonials = unstable_cache(
  async (): Promise<Testimonial[]> => {
    const payload = await getPayload({ config });
    const { docs } = await payload.find({
      collection: "case-studies",
      where: { and: [{ status: { equals: "published" } }, { approved: { equals: true } }] },
      sort: "-updatedAt",
      limit: 6,
      depth: 1,
    });
    return docs.map((doc) => ({
      id: doc.id,
      customer: doc.customer,
      logo: toImage(doc.logo),
      quote: doc.quote.trim(),
      author: doc.quoteAuthor,
      role: doc.quoteRole?.trim() || null,
      outcome: doc.outcome?.trim() || null,
    }));
  },
  ["case-studies", "testimonials"],
  // Saving a case study in /admin expires this straight away; the 10 minutes are a safety net.
  { tags: [CASE_STUDIES_CACHE_TAG], revalidate: 600 },
);

/**
 * Published, customer-approved quotes for the Testimonials section.
 *
 * The pages that show them are prerendered, and `next build` must never need
 * the database (the build environment may not reach it), so during the build
 * this returns nothing. The pages regenerate every 10 minutes and whenever a
 * case study is saved, which fills the section in. Any database error also
 * returns nothing, so the section simply stays hidden.
 */
export async function getTestimonials(): Promise<Testimonial[]> {
  if (process.env.NEXT_PHASE === "phase-production-build") return [];
  try {
    return await fetchTestimonials();
  } catch (error) {
    console.error("testimonials: could not load case studies", error);
    return [];
  }
}
