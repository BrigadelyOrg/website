import Image from "next/image";

import { EYEBROW, H2 } from "@/components/features/shared";
import Emphasis from "@/components/pages/Emphasis";
import { TESTIMONIALS_HEADING } from "@/content/customers";
import { getTestimonials } from "@/lib/case-studies";
import { cn } from "@/lib/utils";

/**
 * "What our customers say about us": quotes from the CMS (Testimonials).
 * Renders nothing until at least one published quote has the customer's
 * approval: no placeholders, no samples.
 */
export default async function Testimonials({ className }: { className?: string }) {
  const testimonials = await getTestimonials();
  if (testimonials.length === 0) return null;

  return (
    <section aria-labelledby="testimonials-heading" className={cn("bg-[#F4EFE4] px-6 py-24 md:py-28", className)}>
      <div className="mx-auto max-w-6xl">
        <p className={cn(EYEBROW, "text-primary-dark")}>Testimonials</p>
        <h2 id="testimonials-heading" className={cn(H2, "mt-5 max-w-3xl text-[#111111]")}>
          <Emphasis text={TESTIMONIALS_HEADING.text} emphasis={TESTIMONIALS_HEADING.emphasis} />
        </h2>
        <ul className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <li key={t.id} className="flex flex-col rounded-[24px] border border-white/80 bg-white/75 p-8 shadow-[0_28px_60px_-34px_rgba(17,17,17,0.3)] backdrop-blur-xl">
              {t.outcome && (
                <p className="self-start rounded-full bg-brand-mint px-3 py-1 font-sans text-[11px] font-bold uppercase tracking-[0.1em] text-primary-dark">
                  {t.outcome}
                </p>
              )}
              <blockquote className="mt-5 flex-1 font-sans text-lg leading-relaxed text-[#111111]">
                <p>&ldquo;{t.quote}&rdquo;</p>
              </blockquote>
              <div className="mt-8 flex items-center gap-4 border-t border-gray-100 pt-6">
                {t.logo && (
                  <Image
                    src={t.logo.url}
                    alt={t.logo.alt}
                    width={t.logo.width ?? 96}
                    height={t.logo.height ?? 96}
                    sizes="96px"
                    className="h-10 w-auto max-w-24 object-contain"
                  />
                )}
                <p className="font-sans text-sm text-gray-600">
                  <span className="block font-semibold text-[#111111]">{t.author}</span>
                  {[t.role, t.customer].filter(Boolean).join(", ")}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
