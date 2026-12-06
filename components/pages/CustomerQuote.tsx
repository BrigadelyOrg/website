import Image from "next/image";

import { EYEBROW, H2 } from "@/components/features/shared";
import Emphasis from "@/components/pages/Emphasis";
import { TESTIMONIALS_HEADING } from "@/content/customers";
import type { BlogImage } from "@/lib/blog/types";
import { cn } from "@/lib/utils";

export type Quote = {
  quote: string;
  author: string;
  role?: string | null;
  customer: string;
  logo?: BlogImage | null;
};

/**
 * One customer's quote, large, under "What our customers say about us". Only
 * ever given a published testimonial the customer approved (CMS → Testimonials).
 */
export default function CustomerQuote({ quote, className }: { quote: Quote; className?: string }) {
  return (
    <section aria-labelledby="customer-quote-heading" className={cn("bg-[#F4EFE4] px-6 py-24 md:py-28", className)}>
      <div className="mx-auto max-w-6xl">
        <p className={cn(EYEBROW, "text-primary-dark")}>Testimonial</p>
        <h2 id="customer-quote-heading" className={cn(H2, "mt-5 max-w-3xl text-[#111111]")}>
          <Emphasis text={TESTIMONIALS_HEADING.text} emphasis={TESTIMONIALS_HEADING.emphasis} />
        </h2>
        <figure className="mt-14 grid gap-10 border-t-2 border-[#111111] pt-10 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-16">
          <blockquote className="text-balance font-sans text-2xl font-semibold leading-snug tracking-[-0.01em] text-[#111111] md:text-[2rem] md:leading-[1.25]">
            <p>&ldquo;{quote.quote}&rdquo;</p>
          </blockquote>
          <figcaption className="flex items-start gap-4 font-sans text-sm text-gray-700 lg:flex-col">
            {quote.logo && (
              <Image
                src={quote.logo.url}
                alt={quote.logo.alt}
                width={quote.logo.width ?? 96}
                height={quote.logo.height ?? 96}
                sizes="96px"
                className="h-10 w-auto max-w-28 object-contain"
              />
            )}
            <span>
              <span className="block font-bold text-[#111111]">{quote.author}</span>
              {[quote.role, quote.customer].filter(Boolean).join(", ")}
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
