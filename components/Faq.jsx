import { EYEBROW, H2 } from "@/components/features/shared";
import FeatureFaqs from "@/components/features/FeatureFaqs";
import DemoLink from "@/components/cta/DemoLink";
import { BUTTON_SECONDARY } from "@/components/pages/styles";
import { HOMEPAGE_FAQS } from "@/lib/homepage-faqs";

// Questions and answers live in lib/homepage-faqs.ts, which also feeds the FAQPage structured data.

const FAQ = () => {
  return (
    <section id="faqs" aria-labelledby="faq-heading" className="scroll-mt-24 bg-[#F4EFE4] px-6 py-24 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className={`${EYEBROW} text-primary-dark`}>FAQ</p>
          <h2 id="faq-heading" className={`${H2} mt-5 text-[#111111]`}>
            Common <span className="text-primary">questions.</span>
          </h2>
          <p className="mt-6 max-w-sm font-sans text-base leading-relaxed text-gray-600">
            Can&apos;t find the answer you need? Our team can walk you through it.
          </p>
          <DemoLink className={`${BUTTON_SECONDARY} mt-6 py-3`} />
        </div>
        <FeatureFaqs faqs={HOMEPAGE_FAQS} />
      </div>
    </section>
  );
};

export default FAQ;
