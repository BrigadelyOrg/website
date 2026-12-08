import { FileText } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";

import { JsonLd } from "@/components/JsonLd";
import AboutTheAuthor from "@/components/blog/AboutTheAuthor";
import ArticleFaqs from "@/components/blog/ArticleFaqs";
import ArticleTableOfContents from "@/components/blog/ArticleTableOfContents";
import AuthorAvatar from "@/components/blog/AuthorAvatar";
import BlogCTA from "@/components/blog/BlogCTA";
import KeyTakeaways from "@/components/blog/KeyTakeaways";
import MobileTableOfContents from "@/components/blog/MobileTableOfContents";
import PostCard from "@/components/blog/PostCard";
import RichText from "@/components/blog/RichText";
import ShareButtons from "@/components/blog/ShareButtons";
import Cta from "@/components/cta/Cta";
import ArticlePrompt from "@/components/leads/ArticlePrompt";
import EmailCapture from "@/components/leads/EmailCapture";
import StickyTrialBar from "@/components/leads/StickyTrialBar";
import { introCtaFor } from "@/content/blogCtas";
import { splitIntro } from "@/lib/blog/intro";
import { LEADS_ENABLED } from "@/lib/leads/enabled";
import { formatPostDate } from "@/lib/blog/format";
import { getPostBySlug, getRelatedPosts } from "@/lib/blog/queries";
import { getContentSettings } from "@/lib/blog/settings";
import type { BlogImage } from "@/lib/blog/types";
import { outlineOf, type OutlineEntry } from "@/lib/outline";
import { DEFAULT_OG_IMAGE, ORGANIZATION_ID, SITE_URL } from "@/lib/site";
import { buildMetadata, ROBOTS_NOINDEX } from "@/lib/metadata";
import { findRedirect } from "@/lib/redirects";
import { cn } from "@/lib/utils";
import { Backdrop } from "@/components/pages/styles";

// Rendered per request from cached queries, so `next build` never needs the
// database. Publishing in /admin expires the cache straight away.
export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ slug: string }>;
};

/** Ids this page uses outside the article text; headings in the text get other ones. */
const PAGE_IDS = [
  "article-body",
  "faqs",
  "faqs-heading",
  "key-takeaways-heading",
  "about-the-author-heading",
  "toc-heading",
  "related-heading",
  "blog-cta-heading",
];

/** Below this many sections, a table of contents isn't worth the space. */
const MIN_TOC_ENTRIES = 2;

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2";

function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).toString();
}

/**
 * The share image: the article's SEO or cover image as an absolute URL (media
 * is served from /api/media/file/…), or the site's default image. Always set,
 * since this page's `openGraph` replaces the root layout's.
 */
function shareImage(image: BlogImage | null) {
  if (!image) return DEFAULT_OG_IMAGE;
  if (image.og) return { url: absoluteUrl(image.og.url), alt: image.alt, width: image.og.width, height: image.og.height };
  return {
    url: absoluteUrl(image.url),
    alt: image.alt,
    ...(image.width && image.height ? { width: image.width, height: image.height } : {}),
  };
}

/**
 * When the article last changed: its last save, or its publish date if that
 * is later (a post can be saved before the publish date it is given).
 */
function lastModified(post: { updatedAt: string; publishedDate: string }): string {
  return post.updatedAt > post.publishedDate ? post.updatedAt : post.publishedDate;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) {
    return { title: "Article not found", robots: ROBOTS_NOINDEX };
  }

  // An SEO title set in the CMS is used exactly as written (it is what the SEO
  // tab previews); otherwise the article title gets " | Brigadely".
  return buildMetadata({
    path: `/blog/${post.slug}`,
    title: post.meta.title ?? post.title,
    absoluteTitle: Boolean(post.meta.title),
    description: post.meta.description ?? post.excerpt,
    image: shareImage(post.meta.image ?? post.coverImage),
    type: "article",
    article: {
      publishedTime: post.publishedDate,
      modifiedTime: lastModified(post),
      authors: post.author ? [post.author.name] : undefined,
      section: post.category?.title,
    },
  });
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const [post, settings] = await Promise.all([getPostBySlug(slug), getContentSettings()]);
  if (!post) {
    // An article whose slug changed, or a redirect added in /admin.
    const destination = await findRedirect(`/blog/${slug}`);
    if (destination) permanentRedirect(destination);
    notFound();
  }

  const related = await getRelatedPosts(post.id, post.category?.id ?? null, post.pillar);
  const url = `${SITE_URL}/blog/${post.slug}`;
  const image = shareImage(post.meta.image ?? post.coverImage);

  const { entries, headingIds } = outlineOf(post.content, PAGE_IDS);
  const toc: OutlineEntry[] = post.faqs.length > 0 ? [...entries, { id: "faqs", title: "FAQs" }] : entries;
  const hasToc = toc.length >= MIN_TOC_ENTRIES;

  const split = splitIntro(post.content);
  const introCtaChoice = introCtaFor(post.category?.title, post.title, post.pillar);
  const introCta = (
    <Cta
      stage={introCtaChoice.stage}
      product={introCtaChoice.stage === "consideration" ? introCtaChoice.product : null}
      placement="article-intro"
      className="my-10"
    />
  );

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.meta.description ?? post.excerpt,
    url,
    image: [image.url],
    // The collection's publish date field is `publishedDate` (required, so always set).
    datePublished: post.publishedDate,
    dateModified: lastModified(post),
    author: post.author
      ? {
          "@type": "Person",
          name: post.author.name,
          jobTitle: post.author.roleTitle ?? undefined,
          description: post.author.bio ?? undefined,
        }
      : { "@type": "Organization", name: "Brigadely", url: SITE_URL },
    // The Organization on every page (root layout), by id.
    publisher: { "@type": "Organization", "@id": ORGANIZATION_ID, name: "Brigadely" },
    mainEntityOfPage: url,
    articleSection: post.category?.title,
    keywords: post.meta.keywords.length > 0 ? post.meta.keywords.join(", ") : undefined,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
      { "@type": "ListItem", position: 3, name: post.title, item: url },
    ],
  };

  const faqSchema =
    post.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        }
      : null;

  return (
    <main>
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema} />
      {faqSchema && <JsonLd data={faqSchema} />}

      <article>
        <header className="relative overflow-hidden bg-[#F5F5F5] px-6 pb-14 pt-28 md:pb-20 lg:pt-32">
          <Backdrop />
          <div className="relative mx-auto max-w-7xl">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 font-sans text-sm">
                <li>
                  <Link href="/" className={`rounded-sm text-gray-600 transition-colors hover:text-primary-dark ${FOCUS_RING}`}>
                    Home
                  </Link>
                </li>
                <li aria-hidden="true" className="text-gray-400">
                  ›
                </li>
                <li>
                  <Link href="/blog" className={`rounded-sm text-gray-600 transition-colors hover:text-primary-dark ${FOCUS_RING}`}>
                    Blog
                  </Link>
                </li>
                <li aria-hidden="true" className="text-gray-400">
                  ›
                </li>
                <li aria-current="page" className="min-w-0 max-w-full truncate text-[#0A0A0A] sm:max-w-md">
                  {post.title}
                </li>
              </ol>
            </nav>

            <div
              className={cn(
                "mt-8 grid items-center gap-10 md:mt-10",
                post.coverImage && "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14 xl:gap-20",
              )}
            >
              <div>
                <p className="flex items-center gap-2.5 font-sans text-sm text-[#0A0A0A]">
                  <FileText aria-hidden="true" className="h-4 w-4" />
                  <span className="font-semibold">Article</span>
                  <span aria-hidden="true" className="h-4 w-px bg-[#0A0A0A]/20" />
                  <span className="text-gray-600">{post.readTime} min read</span>
                </p>

                <h1 className="mt-5 text-balance font-sans text-4xl font-bold leading-[1.12] tracking-[-0.01em] text-[#0A0A0A] md:text-5xl xl:text-[3.5rem]">
                  {post.title}
                </h1>

                {post.category && (
                  <p className="mt-6">
                    <span className="inline-flex rounded-md border border-[#0A0A0A]/10 bg-white px-2.5 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0A0A0A]">
                      {post.category.title}
                    </span>
                  </p>
                )}

                <p className="mt-6 max-w-xl font-sans text-lg leading-relaxed text-gray-600">{post.excerpt}</p>

                <div className="mt-10 flex flex-wrap items-end justify-between gap-6 border-t border-[#0A0A0A]/10 pt-6">
                  {post.author && (
                    <div className="flex items-center gap-3">
                      <AuthorAvatar author={post.author} size={52} />
                      <div className="font-sans">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-gray-600">Author</p>
                        <p className="mt-1 text-base font-medium text-[#0A0A0A]">{post.author.name}</p>
                      </div>
                    </div>
                  )}
                  <div className="font-sans sm:text-right">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-gray-600">Last updated</p>
                    <time dateTime={lastModified(post)} className="mt-1 block text-base font-medium text-[#0A0A0A]">
                      {formatPostDate(lastModified(post))}
                    </time>
                  </div>
                </div>
              </div>

              {post.coverImage && (
                <div className="relative aspect-video overflow-hidden rounded-2xl bg-[#e9e3d6] shadow-[0_24px_60px_-28px_rgba(17,17,17,0.35)]">
                  <Image
                    src={post.coverImage.url}
                    alt={post.coverImage.alt}
                    fill
                    preload
                    sizes="(min-width: 1280px) 640px, (min-width: 1024px) 50vw, calc(100vw - 48px)"
                    className="object-cover"
                  />
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="px-6 py-12 md:py-16 lg:py-20">
          {/* Table of contents on the left, share rail pinned to the right edge, article centred between them. */}
          <div className="mx-auto flex max-w-7xl gap-10 xl:gap-14">
            {hasToc ? (
              <aside className="sticky top-28 hidden w-64 shrink-0 self-start lg:block xl:w-72">
                <ArticleTableOfContents entries={toc} button={settings.tocButton} />
              </aside>
            ) : (
              // Balances the share rail, so an article without a table of contents sits centred on the page.
              <div aria-hidden="true" className="hidden w-12 shrink-0 xl:block" />
            )}

            <div className="min-w-0 flex-1">
              <div id="article-body" className="mx-auto max-w-[720px]">
                {hasToc && <MobileTableOfContents entries={toc} className="mb-10" />}

                {post.keyTakeaways.length > 0 && (
                  <div className="mb-12">
                    <KeyTakeaways items={post.keyTakeaways} />
                  </div>
                )}

                {/* The introduction, then a call to action matched to the article's topic, then the rest. */}
                {split ? (
                  <>
                    <RichText data={split.intro} headingIds={headingIds} />
                    {introCta}
                    <RichText data={split.rest} headingIds={headingIds} />
                  </>
                ) : (
                  <>
                    <RichText data={post.content} headingIds={headingIds} />
                    {introCta}
                  </>
                )}

                {post.faqs.length > 0 && <ArticleFaqs faqs={post.faqs} />}

                {LEADS_ENABLED && (
                  <EmailCapture variant="newsletter" placement="article-end" className="mt-14 rounded-2xl bg-[#F5F5F5] p-7 md:p-8" />
                )}

                {post.author && <AboutTheAuthor author={post.author} />}

                <ShareButtons variant="inline" url={url} title={post.title} className="mt-12 xl:hidden" />
              </div>
            </div>

            <aside aria-label="Share and navigation" className="sticky top-28 hidden w-12 shrink-0 self-start xl:block">
              <ShareButtons variant="rail" url={url} title={post.title} progressTargetId="article-body" />
            </aside>
          </div>
        </div>
      </article>

      <BlogCTA className="pb-6 pt-6 md:pt-10" />

      {/* Buyer-intent articles (a checkbox in the CMS): the phone trial bar and a one-time email prompt. */}
      {post.buyerIntent && (
        <>
          <StickyTrialBar />
          {LEADS_ENABLED && <ArticlePrompt />}
        </>
      )}

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="bg-white px-6 pb-24">
          <div className="mx-auto max-w-7xl">
            <h2
              id="related-heading"
              className="mb-10 font-sans text-3xl font-bold leading-[1.1] tracking-[-0.01em] text-[#0A0A0A] md:text-4xl"
            >
              Related <span className="text-[#0a8754]">articles.</span>
            </h2>
            <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {related.map((relatedPost) => (
                <PostCard key={relatedPost.id} post={relatedPost} headingLevel="h3" />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
