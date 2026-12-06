import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import DemoLink from "@/components/cta/DemoLink";
import { EYEBROW, FOCUS_RING, H2, ON_DARK_ACCENT } from "@/components/features/shared";
import Emphasis from "@/components/pages/Emphasis";
import {
  BUTTON_ON_DARK,
  BUTTON_PRIMARY,
  BUTTON_SECONDARY,
  GLASS,
  GLASS_DARK,
  GLASS_PILL,
  GridBackdrop,
  H1,
  INK_BAND,
} from "@/components/pages/styles";
import { FEATURE_NAV, type FeatureSlug } from "@/content/navigation";
import type { BlogImage } from "@/lib/blog/types";
import { SIGNUP_URL, TRIAL_CTA } from "@/lib/site";
import { cn } from "@/lib/utils";

import ProductPreview, { ClientsPreview, HERO_PILLS, LEDGER_LINES, Status } from "./ProductPreview";

/**
 * The sections of the solution pages, in the three designs the CMS offers
 * (`layout`: industry, team, partner). app/(frontend)/solutions/[slug]/page.tsx
 * picks which ones a page uses.
 */

export type Hero = { eyebrow?: string | null; heading: string; emphasis?: string | null; body: string };
export type Problem = { id?: string | null; title: string; body: string };
export type Help = {
  id?: string | null;
  title: string;
  body: string;
  label?: string | null;
  product: FeatureSlug | null;
  image: BlogImage | null;
};

const PHOTO_SIZES = "(min-width: 1152px) 34rem, (min-width: 960px) 46vw, 100vw";

/* ── Hero ──────────────────────────────────────────────────────────── */

function Breadcrumb({ title, tone = "light", centered }: { title: string; tone?: "light" | "dark"; centered?: boolean }) {
  const dark = tone === "dark";
  return (
    <nav aria-label="Breadcrumb" className={cn("font-sans text-sm", dark ? "text-white/70" : "text-gray-600", centered && "text-center")}>
      <Link href="/" className={cn("rounded-sm", dark ? "hover:text-white" : "hover:text-primary-dark", FOCUS_RING)}>
        Home
      </Link>
      <span aria-hidden="true" className="mx-2">
        ›
      </span>
      <span aria-current="page" className={dark ? "text-white" : "text-[#111111]"}>
        {title}
      </span>
    </nav>
  );
}

/** The hero's words and buttons: breadcrumb, eyebrow, headline, body, trial and demo. */
function HeroCopy({ title, hero, tone = "light", centered }: { title: string; hero: Hero; tone?: "light" | "dark"; centered?: boolean }) {
  const dark = tone === "dark";
  return (
    <div className={cn(centered && "text-center")}>
      <Breadcrumb title={title} tone={tone} centered={centered} />
      {hero.eyebrow && <p className={cn(EYEBROW, "mt-10", dark ? ON_DARK_ACCENT : "text-primary-dark")}>{hero.eyebrow}</p>}
      <h1 className={cn(H1, "mt-5", dark && "text-white", centered && "mx-auto max-w-4xl")}>
        <Emphasis text={hero.heading} emphasis={hero.emphasis} className={dark ? ON_DARK_ACCENT : "text-primary"} />
      </h1>
      <p
        className={cn(
          "mt-6 max-w-xl font-sans text-lg leading-relaxed",
          dark ? "text-white/80" : "text-gray-700",
          centered && "mx-auto",
        )}
      >
        {hero.body}
      </p>
      <div className={cn("mt-9 flex flex-wrap gap-3", centered && "justify-center")}>
        <Link href={SIGNUP_URL} target="_blank" rel="noopener" className={BUTTON_PRIMARY}>
          {TRIAL_CTA}
        </Link>
        <DemoLink className={dark ? BUTTON_ON_DARK : BUTTON_SECONDARY} />
      </div>
    </div>
  );
}

/** A frosted ledger with one line per product on the page (example figures). */
export function LedgerCard({ products }: { products: FeatureSlug[] }) {
  const lines = (products.length > 0 ? products : (["payroll", "statutory-compliance", "vendor-payments"] as FeatureSlug[])).slice(0, 4);
  return (
    <div className={cn(GLASS, "p-2.5")}>
      <div className="rounded-xl bg-white px-5 pb-2 pt-4 font-sans text-[#111111]">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[13px] font-bold">Ledger</p>
          <p className="text-[11px] font-medium text-gray-600">This month</p>
        </div>
        <ul className="mt-3 divide-y divide-gray-100 border-t border-gray-100">
          {lines.map((product) => {
            const line = LEDGER_LINES[product];
            return (
              <li key={product} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 py-2.5">
                <span className="min-w-0">
                  <span className="block truncate text-[13px] font-semibold">{line.label}</span>
                  <span className="block truncate text-[11px] text-gray-600">{line.detail}</span>
                </span>
                <span className="text-right">
                  <span className="block whitespace-nowrap text-[13px] font-semibold tabular-nums">{line.amount}</span>
                  <Status tone={line.status === "Posted" ? "muted" : "green"}>{line.status}</Status>
                </span>
              </li>
            );
          })}
        </ul>
        <p className="border-t border-gray-100 pt-2 text-[10px] font-medium text-gray-600">Example figures</p>
      </div>
    </div>
  );
}

/** Wraps a drawing so screen readers hear one short description instead of its figures. */
function Drawing({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div role="img" aria-label={label} className={className}>
      <div aria-hidden="true">{children}</div>
    </div>
  );
}

/**
 * Industry hero: the words on the left; on the right, the page's photo with
 * the ledger laid over it (or the ledger on its own over the grid).
 */
export function IndustryHero({ title, hero, image, products }: { title: string; hero: Hero; image: BlogImage | null; products: FeatureSlug[] }) {
  return (
    <section className="relative overflow-hidden bg-[#F4EFE4] px-6 pb-24 pt-32 lg:pt-40">
      <GridBackdrop />
      <div className="relative mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
        <HeroCopy title={title} hero={hero} />
        {image ? (
          <div className="relative mx-auto w-full max-w-md pb-24 lg:max-w-none lg:pb-12 lg:pl-10">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-[#E9E2D3] lg:aspect-[5/6]">
              <Image src={image.url} alt={image.alt} fill priority sizes={PHOTO_SIZES} className="object-cover object-[50%_20%]" />
            </div>
            {/* Low on the photo, so faces near the top stay in view. */}
            <Drawing label="Illustration: a Brigadely ledger with this month's payments" className="absolute -left-3 bottom-0 w-[88%] sm:-left-8 lg:-left-4 lg:w-[66%]">
              <LedgerCard products={products} />
            </Drawing>
            {products.includes("statutory-compliance") && (
              <p aria-hidden="true" className={cn(GLASS_PILL, "absolute right-4 top-5 tabular-nums")}>
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                {HERO_PILLS.paye}
              </p>
            )}
          </div>
        ) : (
          <Drawing label="Illustration: a Brigadely ledger with this month's payments" className="relative mx-auto w-full max-w-md">
            <LedgerCard products={products} />
            {products.includes("payroll") && (
              <p className={cn(GLASS_PILL, "absolute -bottom-5 -right-2 tabular-nums sm:-right-6")}>
                <span className="h-1.5 w-1.5 rounded-full bg-[#111111]" />
                {HERO_PILLS.payroll}
              </p>
            )}
          </Drawing>
        )}
      </div>
    </section>
  );
}

/**
 * Team hero: one wide, dark photo panel with the words over it (white on a
 * shaded left side) and the first product's screen floating on the right.
 */
export function TeamHero({ title, hero, image, product }: { title: string; hero: Hero; image: BlogImage | null; product: FeatureSlug | null }) {
  return (
    <section className="px-3 pt-[5.5rem] lg:px-4 lg:pt-24">
      <div className={cn("relative mx-auto max-w-[88rem] overflow-hidden rounded-[28px]", INK_BAND)}>
        {image ? (
          <>
            <Image src={image.url} alt={image.alt} fill priority sizes="100vw" className="object-cover object-[70%_center]" />
            <div aria-hidden="true" className="absolute inset-0 bg-[#0E1311]/70 lg:bg-transparent lg:bg-gradient-to-r lg:from-[#0E1311]/95 lg:via-[#0E1311]/70 lg:to-[#0E1311]/10" />
          </>
        ) : (
          <>
            <GridBackdrop tone="dark" />
            <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-0 h-[30rem] w-[30rem] rounded-full bg-primary/25 blur-[130px]" />
          </>
        )}
        <div className="relative mx-auto grid max-w-6xl items-end gap-14 px-6 pb-16 pt-16 sm:px-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:px-6 lg:pb-24 lg:pt-28">
          <HeroCopy title={title} hero={hero} tone="dark" />
          <Drawing label={`Illustration: ${product ? FEATURE_NAV[product].name : "Brigadely"} in Brigadely`} className="w-full max-w-sm lg:justify-self-end">
            <div className={cn(GLASS, "border-white/30 bg-white/20 p-2.5")}>
              <ProductPreview product={product} />
            </div>
          </Drawing>
        </div>
      </div>
    </section>
  );
}

/**
 * Partner hero: the headline centred, then a wide photo with the firm's
 * client list laid over it.
 */
export function PartnerHero({ title, hero, image }: { title: string; hero: Hero; image: BlogImage | null }) {
  return (
    <section className="relative overflow-hidden bg-[#F4EFE4] px-6 pt-32 lg:pt-40">
      <GridBackdrop />
      <div className="relative">
        <HeroCopy title={title} hero={hero} centered />
      </div>
      <div className="relative mx-auto mt-16 max-w-6xl">
        {image ? (
          <div className="relative aspect-[5/6] overflow-hidden rounded-t-[28px] bg-[#E9E2D3] sm:aspect-[16/8]">
            <Image src={image.url} alt={image.alt} fill priority sizes="(min-width: 1152px) 72rem, 100vw" className="object-cover" />
          </div>
        ) : (
          <div aria-hidden="true" className="h-56 rounded-t-[28px] bg-[#E9E2D3]/70 sm:h-80" />
        )}
        <Drawing
          label="Illustration: an accounting firm's client businesses in Brigadely"
          className="relative -mt-24 px-4 pb-0 sm:absolute sm:right-8 sm:top-1/2 sm:mt-0 sm:w-[22rem] sm:-translate-y-1/2 sm:px-0"
        >
          <div className={cn(GLASS, "p-2.5")}>
            <ClientsPreview />
          </div>
        </Drawing>
      </div>
    </section>
  );
}

/* ── Problems ──────────────────────────────────────────────────────── */

const ProblemsHeading = ({ dark }: { dark?: boolean }) => (
  <>
    <p className={cn(EYEBROW, dark ? ON_DARK_ACCENT : "text-primary-dark")}>The problem</p>
    <h2 id="problems-heading" className={cn(H2, "mt-5", dark ? "text-white" : "text-[#111111]")}>
      What gets in the <span className={dark ? ON_DARK_ACCENT : "text-primary"}>way.</span>
    </h2>
  </>
);

const pad = (n: number) => String(n).padStart(2, "0");

/** Industry: a numbered editorial list beside a sticky heading. */
export function ProblemsList({ problems }: { problems: Problem[] }) {
  return (
    <section aria-labelledby="problems-heading" className="px-6 py-24 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <ProblemsHeading />
        </div>
        <ol className="border-t-2 border-[#111111]">
          {problems.map((problem, index) => (
            <li key={problem.id ?? problem.title} className="grid gap-x-8 gap-y-3 border-b border-gray-200 py-9 sm:grid-cols-[4.5rem_minmax(0,1fr)]">
              <span aria-hidden="true" className="font-sans text-4xl font-black leading-none tracking-[-0.04em] tabular-nums text-primary-dark">
                {pad(index + 1)}
              </span>
              <div>
                <h3 className="font-sans text-xl font-bold leading-snug text-[#111111]">{problem.title}</h3>
                <p className="mt-3 max-w-xl font-sans text-base leading-relaxed text-gray-600">{problem.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Team and partner: the problems side by side, each under a heavy rule. */
export function ProblemsColumns({ problems, tone = "white" }: { problems: Problem[]; tone?: "white" | "bone" }) {
  return (
    <section aria-labelledby="problems-heading" className={cn("px-6 py-24 md:py-28", tone === "bone" && "bg-[#F4EFE4]")}>
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <ProblemsHeading />
        </div>
        <ol className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-3">
          {problems.map((problem, index) => (
            <li key={problem.id ?? problem.title} className="border-t-2 border-[#111111] pt-6">
              <span aria-hidden="true" className="font-sans text-sm font-bold tabular-nums text-primary-dark">
                {pad(index + 1)}
              </span>
              <h3 className="mt-4 font-sans text-xl font-bold leading-snug text-[#111111]">{problem.title}</h3>
              <p className="mt-3 font-sans text-base leading-relaxed text-gray-600">{problem.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ── How Brigadely helps ───────────────────────────────────────────── */

const productLink = (product: FeatureSlug | null) =>
  product ? { href: FEATURE_NAV[product].href, label: `See ${FEATURE_NAV[product].name}` } : null;

const helpLabel = (help: Help) => help.label?.trim() || (help.product ? FEATURE_NAV[help.product].name : null);

/** The product drawing on a bone panel, or over the item's photo when it has one. */
function HelpVisual({ help }: { help: Help }) {
  return (
    <div className="relative overflow-hidden rounded-[28px] bg-[#F4EFE4]">
      {help.image ? (
        <>
          <Image src={help.image.url} alt={help.image.alt} fill sizes={PHOTO_SIZES} className="object-cover" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#0E1311]/45 to-transparent" />
        </>
      ) : (
        <GridBackdrop />
      )}
      <div className="relative flex min-h-[22rem] items-center justify-center p-6 sm:min-h-[26rem] sm:p-12">
        <Drawing label={`Illustration: ${help.title}`} className="w-full max-w-sm">
          <div className={cn(GLASS, "p-2.5", help.image && "border-white/40 bg-white/25")}>
            <ProductPreview product={help.product} />
          </div>
        </Drawing>
      </div>
    </div>
  );
}

/** Team: one large section per item, the drawing and the words swapping sides each time. */
export function HelpsBlocks({ helps }: { helps: Help[] }) {
  return (
    <section aria-labelledby="helps-heading" className="px-6 pb-24 md:pb-28">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl border-t border-gray-200 pt-20">
          <p className={cn(EYEBROW, "text-primary-dark")}>How it works</p>
          <h2 id="helps-heading" className={cn(H2, "mt-5 text-[#111111]")}>
            How Brigadely <span className="text-primary">helps.</span>
          </h2>
        </div>
        <div className="mt-16 space-y-20 md:space-y-28">
          {helps.map((help, index) => {
            const link = productLink(help.product);
            const label = helpLabel(help);
            return (
              <article key={help.id ?? help.title} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
                <div className={cn(index % 2 === 1 && "lg:order-2")}>
                  <HelpVisual help={help} />
                </div>
                <div>
                  {label && <p className={cn(EYEBROW, "text-primary-dark")}>{label}</p>}
                  <h3 className="mt-4 text-balance font-sans text-3xl font-black leading-[1.05] tracking-[-0.025em] text-[#111111] md:text-4xl">
                    {help.title}
                  </h3>
                  <p className="mt-5 max-w-lg font-sans text-lg leading-relaxed text-gray-600">{help.body}</p>
                  {link && (
                    <Link
                      href={link.href}
                      className={cn("mt-7 inline-flex items-center gap-1.5 rounded-sm font-sans text-sm font-semibold text-primary-dark hover:underline", FOCUS_RING)}
                    >
                      {link.label} <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const FOCUS_RING_DARK =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3A8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E1311]";

/** Partner: a dark band with a grid of frosted cards; the first, larger one has its product's drawing. */
export function HelpsGrid({ helps }: { helps: Help[] }) {
  return (
    <section aria-labelledby="helps-heading" className={cn("relative overflow-hidden px-6 py-24 md:py-28", INK_BAND)}>
      <GridBackdrop tone="dark" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-24 h-[28rem] w-[28rem] rounded-full bg-primary/20 blur-[130px]" />
      <div className="relative mx-auto max-w-6xl">
        <p className={cn(EYEBROW, ON_DARK_ACCENT)}>How it works</p>
        <h2 id="helps-heading" className={cn(H2, "mt-5 max-w-2xl text-white")}>
          How Brigadely <span className={ON_DARK_ACCENT}>helps.</span>
        </h2>
        <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {helps.map((help, index) => {
            const link = productLink(help.product);
            const label = helpLabel(help);
            const featured = index === 0 && help.product;
            return (
              <li
                key={help.id ?? help.title}
                className={cn(GLASS_DARK, "flex flex-col p-7", featured && "md:col-span-2 lg:row-span-2 lg:grid lg:grid-cols-2 lg:items-center lg:gap-8")}
              >
                {featured && (
                  <Drawing label={`Illustration: ${help.title}`} className="mb-8 lg:order-2 lg:mb-0">
                    <ProductPreview product={help.product} />
                  </Drawing>
                )}
                <div className="flex flex-1 flex-col">
                  {label && <p className={cn(EYEBROW, ON_DARK_ACCENT)}>{label}</p>}
                  <h3 className={cn("font-sans font-bold leading-snug text-white", label && "mt-3", featured ? "text-2xl" : "text-lg")}>{help.title}</h3>
                  <p className="mt-3 flex-1 font-sans text-[15px] leading-relaxed text-white/70">{help.body}</p>
                  {link && (
                    <Link
                      href={link.href}
                      className={cn("mt-6 inline-flex items-center gap-1.5 self-start rounded-sm font-sans text-sm font-semibold text-[#7DD3A8] hover:underline", FOCUS_RING_DARK)}
                    >
                      {link.label} <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
