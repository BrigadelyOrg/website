import Image from "next/image";

import { getTestimonials } from "@/lib/case-studies";
import { cn } from "@/lib/utils";

/**
 * Customer quotes from the CMS (Case studies). Renders nothing until at least
 * one published quote has the customer's approval: no placeholders, no samples.
 */
export default async function Testimonials({ className }: { className?: string }) {
  const testimonials = await getTestimonials();
  if (testimonials.length === 0) return null;

  return (
    <section aria-labelledby="testimonials-heading" className={cn("px-6 py-24", className)}>
      <div className="mx-auto max-w-6xl">
        <h2
          id="testimonials-heading"
          className="max-w-2xl font-sans text-4xl font-black leading-[0.98] tracking-[-0.03em] text-[#111111] md:text-5xl"
        >
          In our customers&apos; <span className="text-primary">words.</span>
        </h2>
        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <li key={t.id} className="flex flex-col rounded-3xl bg-[#F4EFE4] p-8">
              {t.outcome && (
                <p className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-primary-dark">{t.outcome}</p>
              )}
              <blockquote className="mt-4 flex-1 font-sans text-lg leading-relaxed text-[#111111]">
                <p>&ldquo;{t.quote}&rdquo;</p>
              </blockquote>
              <div className="mt-8 flex items-center gap-4">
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
