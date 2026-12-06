import { revalidatePath, revalidateTag } from "next/cache";

/** Every cached case-study query carries this tag (lib/case-studies.ts). */
export const CASE_STUDIES_CACHE_TAG = "case-studies";

/** The pages that show testimonials; they are regenerated when a case study changes. */
export const TESTIMONIAL_PATHS = ["/", "/pricing"] as const;

/** Expires cached case studies and regenerates the pages that show them. Called from Payload hooks. */
export function revalidateCaseStudies(): void {
  try {
    revalidateTag(CASE_STUDIES_CACHE_TAG, { expire: 0 });
    for (const path of TESTIMONIAL_PATHS) revalidatePath(path);
  } catch {
    // Outside a Next.js request (Payload CLI scripts) there is no cache to expire.
  }
}
