import type { Metadata } from "next";

import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "./site";

/**
 * Indexable pages: Google may show large image previews and full snippets.
 * The root layout uses it as the default; buildMetadata() sets it on every page.
 */
export const ROBOTS_INDEX: NonNullable<Metadata["robots"]> = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    "max-video-preview": -1,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
};

/** Pages kept out of search results whose links may still be followed. */
export const ROBOTS_NOINDEX: NonNullable<Metadata["robots"]> = { index: false, follow: true };

export type ShareImage = { url: string; alt?: string; width?: number; height?: number };

export type PageMetadataInput = {
  /** The page's path on this site: "/" for the home page, "/pricing", "/blog/some-post". */
  path: string;
  /** The page's title. " | Brigadely" is added unless `absoluteTitle` is set. */
  title: string;
  /** Use `title` exactly as given: titles that already name the brand, and CMS SEO titles. */
  absoluteTitle?: boolean;
  description: string;
  /** Share image (made absolute if it is a path); defaults to the site's share image. */
  image?: ShareImage | null;
  type?: "website" | "article";
  /** Open Graph article details, for `type: "article"`. */
  article?: { publishedTime?: string; modifiedTime?: string; authors?: string[]; section?: string };
  /** Keep the page out of search results (it still has a canonical URL). */
  noindex?: boolean;
};

/** The page's absolute URL: SITE_URL for "/", otherwise SITE_URL + path (no trailing slash). */
export function pageUrl(path: string): string {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

/** Collapses the stray spaces CMS titles can carry ("…? | Brigadely  "). */
const tidy = (text: string) => text.replace(/\s+/g, " ").trim();

/**
 * Every public route's metadata: a full title (the layout's "%s | Brigadely"
 * template is bypassed, so titles are the same wherever they are set), the
 * description, a canonical URL, Open Graph and Twitter tags with an image, and
 * robots.
 *
 * Each page states all of these because Next.js merges metadata shallowly: a
 * page that sets `openGraph` or `twitter` replaces the layout's entirely.
 */
export function buildMetadata(input: PageMetadataInput): Metadata {
  const url = pageUrl(input.path);
  const title = tidy(input.absoluteTitle ? input.title : `${input.title} | ${SITE_NAME}`);
  const description = tidy(input.description);
  const image = input.image
    ? { ...input.image, url: new URL(input.image.url, SITE_URL).toString() }
    : DEFAULT_OG_IMAGE;

  const openGraph: NonNullable<Metadata["openGraph"]> =
    input.type === "article"
      ? {
          type: "article",
          url,
          siteName: SITE_NAME,
          locale: "en_NG",
          title,
          description,
          images: [image],
          publishedTime: input.article?.publishedTime,
          modifiedTime: input.article?.modifiedTime,
          authors: input.article?.authors,
          section: input.article?.section,
        }
      : { type: "website", url, siteName: SITE_NAME, locale: "en_NG", title, description, images: [image] };

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    robots: input.noindex ? ROBOTS_NOINDEX : ROBOTS_INDEX,
    openGraph,
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
