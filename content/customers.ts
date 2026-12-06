/**
 * Customer logos shown under TRUSTED_HEADING: the home
 * page hero, the feature pages and /pricing. Files are in /public/img; sizes
 * are the files' own, for next/image.
 *
 * `alt` names the company and says it's a logo: that's what the image shows.
 * The section heading already gives the context (customers), so the alt text
 * doesn't repeat it or add keywords.
 */
/**
 * The heading above the logos. It used to say "across Africa", which isn't
 * confirmed (TODO(selim): confirm whether customers outside Nigeria use Brigadely).
 */
export const TRUSTED_HEADING = "Trusted by growing businesses";

export const TRUSTED_COMPANIES = [
  { name: "Alveum", alt: "Alveum logo", src: "/img/alveum.png", width: 706, height: 104 },
  { name: "FBIS Tech", alt: "FBIS Tech logo", src: "/img/fbis-logo.webp", width: 96, height: 96 },
  { name: "Ogentic AI", alt: "Ogentic AI logo", src: "/img/ogentic-logo.svg", width: 898, height: 225 },
  { name: "Qomat School", alt: "Qomat School logo", src: "/img/qomat-logo.jpeg", width: 611, height: 647 },
  { name: "Uphiva", alt: "Uphiva logo", src: "/img/uphiva-logo.jpg", width: 150, height: 150 },
] as const;

/** The heading over customer quotes (CMS → Testimonials), wherever they appear. */
export const TESTIMONIALS_HEADING = { text: "What our customers say about us", emphasis: "about us" } as const;
