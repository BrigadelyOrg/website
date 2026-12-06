import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import Cta from "@/components/cta/Cta";
import DemoLink from "@/components/cta/DemoLink";
import { JsonLd } from "@/components/JsonLd";
import PostCard from "@/components/blog/PostCard";
import { BUTTON_SECONDARY, GridBackdrop, INK_BAND, TrustedLogos } from "@/components/pages/styles";
import { FEATURE_PAGES, GLOSSARY_GUIDES } from "@/content/featurePages";
import { FEATURE_NAV, FEATURE_NAV_ITEMS, type FeatureSlug } from "@/content/navigation";
import { guidesForProduct } from "@/lib/blog/guides";
import { publicFileExists } from "@/lib/public-files";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/structured-data";

import { cn } from "@/lib/utils";

import FeatureCapabilities from "./FeatureCapabilities";
import FeatureFaqs from "./FeatureFaqs";
import FeatureHero from "./FeatureHero";
import FeatureImage from "./FeatureImage";
import { EYEBROW, FOCUS_RING, H2, ON_DARK_ACCENT, PANEL_WIDTH, SCREENSHOT_SIZES } from "./shared";

/**
 * Metadata for a feature page: its briefed title (already ending in
 * "| Brigadely") and description, and its own share image once that file
 * exists, else the site default.
 */
export function featureMetadata(slug: FeatureSlug): Metadata {
  const page = FEATURE_PAGES[slug];
  const { ogImage } = page;
  return buildMetadata({
    path: `/${slug}`,
    title: page.metaTitle,
    absoluteTitle: true,
    description: page.metaDescription,
    image: publicFileExists(ogImage.src)
      ? { url: ogImage.src, width: ogImage.width, height: ogImage.height, alt: ogImage.alt }
      : null,
  });
}

/**
 * The shared template for the six product feature pages. All page copy comes
 * from content/featurePages.ts. Statically rendered: nothing here reads the
 * request or the CMS.
 *
 * Every page has the same sections in the same order (hero, module switcher and
 * customer logos, capabilities, ledger band, glossary guides, FAQs, closing
 * banner). The hero and the capabilities take the arrangement each page's
 * content sets (`heroLayout`, `capabilities.layout`), so the pages share one
 * system without looking identical.
 */
export default async function FeaturePage({ slug }: { slug: FeatureSlug }) {
  const page = FEATURE_PAGES[slug];
  const navItem = FEATURE_NAV[slug];
  const guides = await guidesForProduct(slug);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <main>
      <JsonLd data={faqSchema} />
      <JsonLd data={breadcrumbSchema([{ name: navItem.name, path: `/${slug}` }])} />

      {/* 1. Hero */}
      <FeatureHero page={page} navItem={navItem} />

      {/* 2. Module switcher (links between the six pages) and customer logos */}
      <div className="px-6 pt-14 md:pt-16">
        <nav aria-label="Brigadely platform" className="mx-auto max-w-6xl">
          <p className="text-center font-sans text-sm font-semibold text-gray-600">Explore the platform</p>
          <ul className="-mx-6 mt-5 flex gap-2 overflow-x-auto px-6 pb-2 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:justify-center lg:overflow-visible lg:px-0">
            {FEATURE_NAV_ITEMS.map((item) => {
              const current = item.href === navItem.href;
              return (
                // Below lg the row scrolls sideways, so the current page's pill goes first to stay in view.
                <li key={item.href} className={cn("shrink-0", current && "max-lg:order-first")}>
                  <Link
                    href={item.href}
                    aria-current={current ? "page" : undefined}
                    className={cn(
                      "inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2.5 font-sans text-sm font-semibold transition-colors",
                      current
                        ? "border-[#111111] bg-[#111111] text-white"
                        : "border-gray-200 bg-white text-[#111111] hover:border-primary hover:text-primary",
                      FOCUS_RING,
                    )}
                  >
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <TrustedLogos className="mx-auto mt-10 max-w-6xl border-y border-gray-100 px-0" />
      </div>

      {/* 3. Capabilities */}
      <FeatureCapabilities section={page.capabilities} />

      {/* 4. How it connects to the ledger: a dark band, the image beside the three connections */}
      <section aria-labelledby="ledger-heading" className="px-3 lg:px-4">
        <div className={`${PANEL_WIDTH} relative overflow-hidden rounded-[28px] ${INK_BAND} px-6 py-20 sm:px-10 md:py-24 lg:px-14`}>
          <GridBackdrop tone="dark" />
          <div aria-hidden="true" className="pointer-events-none absolute -left-32 bottom-0 h-[28rem] w-[28rem] rounded-full bg-primary/20 blur-[130px]" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="order-2 lg:order-1">
              <FeatureImage
                {...page.ledger.image}
                tone="dark"
                sizes={SCREENSHOT_SIZES}
                className="rounded-2xl"
                imageClassName="shadow-[0_32px_64px_-24px_rgba(0,0,0,0.5)]"
              />
            </div>
            <div className="order-1 lg:order-2">
              <p className={`${EYEBROW} ${ON_DARK_ACCENT}`}>The ledger</p>
              <h2 id="ledger-heading" className={`${H2} mt-5 text-white`}>
                How it connects to the Brigadely <span className={ON_DARK_ACCENT}>ledger.</span>
              </h2>
              <p className="mt-6 max-w-xl font-sans text-base leading-relaxed text-white/70">{page.ledger.intro}</p>
              <ul className="mt-10 divide-y divide-white/10 border-y border-white/10">
                {page.ledger.links.map((link, index) => (
                  <li key={link.label} className="flex gap-5 py-6">
                    <span aria-hidden="true" className={cn("w-7 shrink-0 pt-0.5 font-sans text-sm font-bold tabular-nums", ON_DARK_ACCENT)}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-sans text-base font-bold text-white">{link.label}</h3>
                      <p className="mt-1.5 font-sans text-sm leading-relaxed text-white/65">{link.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Related glossary guides */}
      <section aria-labelledby="glossary-heading" className="mt-24 bg-[#F4EFE4] px-6 py-24 md:mt-28">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div>
            <p className={`${EYEBROW} text-primary-dark`}>Learn the terms</p>
            <h2 id="glossary-heading" className={`${H2} mt-5 text-[#111111]`}>
              Related glossary <span className="text-primary">guides.</span>
            </h2>
            <p className="mt-6 max-w-md font-sans text-base leading-relaxed text-gray-600">
              Plain-English explanations of the terms on this page, from the Brigadely glossary.
            </p>
            <Link
              href="/glossary"
              className={`mt-6 inline-flex items-center gap-1.5 rounded-sm font-sans text-sm font-semibold text-primary-dark transition-colors hover:underline ${FOCUS_RING}`}
            >
              Browse the full glossary <span aria-hidden="true">→</span>
            </Link>
          </div>
          <ul className="grid content-start border-t-2 border-[#111111] sm:grid-cols-2 sm:gap-x-8">
            {page.glossary.map((guide) => (
              <li key={guide} className="border-b border-[#111111]/10">
                <Link
                  href={`/glossary/${guide}`}
                  className={`group flex h-full items-center gap-4 rounded-sm py-4 ${FOCUS_RING}`}
                >
                  <span className="flex-1 font-sans text-[15px] font-semibold leading-snug text-[#111111] transition-colors group-hover:text-primary-dark">
                    {GLOSSARY_GUIDES[guide]}
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-gray-400 transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5b. Blog articles on this product (filled in after the build; nothing shows until there are some) */}
      {guides.length > 0 && (
        <section aria-labelledby="guides-heading" className="px-6 pt-24 md:pt-28">
          <div className="mx-auto max-w-6xl">
            <p className={`${EYEBROW} text-primary-dark`}>From the blog</p>
            <h2 id="guides-heading" className={`${H2} mt-5 text-[#111111]`}>
              Related <span className="text-primary">guides.</span>
            </h2>
            <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {guides.map((post) => (
                <PostCard key={post.id} post={post} headingLevel="h3" />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. FAQs (also the FAQPage structured data above) */}
      <section aria-labelledby="faq-heading" className="px-6 py-24 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className={`${EYEBROW} text-primary`}>FAQ</p>
            <h2 id="faq-heading" className={`${H2} mt-5 text-[#111111]`}>
              Frequently asked <span className="text-primary">questions.</span>
            </h2>
            <p className="mt-6 max-w-sm font-sans text-base leading-relaxed text-gray-600">
              Can&apos;t find the answer you need? Our team can walk you through it.
            </p>
            <DemoLink className={`${BUTTON_SECONDARY} mt-6 py-3`} />
          </div>
          <FeatureFaqs faqs={page.faqs} />
        </div>
      </section>

      {/* 7. Closing band: free trial and demo */}
      <div className="px-3 pb-6 lg:px-4">
        <Cta stage="decision" tone="dark" placement={`product-${slug}-end`} className={PANEL_WIDTH} />
      </div>
    </main>
  );
}
