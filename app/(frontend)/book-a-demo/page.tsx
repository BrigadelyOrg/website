import CalendlyButton from "@/components/CalendlyButton";
import WhatsAppButton from "@/components/cta/WhatsAppButton";
import { EYEBROW } from "@/components/features/shared";
import DemoRequestForm from "@/components/leads/DemoRequestForm";
import { LIVE_REMITTANCES } from "@/content/capabilities";
import { LEADS_ENABLED } from "@/lib/leads/enabled";
import { CONTACT_EMAIL } from "@/lib/site";
import { buildMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata({
  path: "/book-a-demo",
  title: "Book a Demo",
  description: `See Brigadely with your own setup: payroll, ${LIVE_REMITTANCES} remittance and vendor payments on one ledger. Tell us about your team and we'll arrange a demo.`,
});

export default function BookADemoPage() {
  return (
    <main>
      <section className="bg-[linear-gradient(180deg,#F4EFE4_0%,#FFFFFF_36rem)] px-6 pb-24 pt-36 lg:pt-44">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div>
            <p className={cn(EYEBROW, "text-primary-dark")}>Book a demo</p>
            <h1 className="mt-5 text-balance font-sans text-4xl font-black leading-[1.02] tracking-[-0.03em] text-[#111111] md:text-5xl">
              See Brigadely run your <span className="text-primary">payroll.</span>
            </h1>
            <p className="mt-6 max-w-md font-sans text-lg leading-relaxed text-gray-600">
              Tell us about your team and we&apos;ll walk you through payroll, {LIVE_REMITTANCES} remittance and
              vendor payments on one ledger.
            </p>
            <div className="mt-10 border-t border-[#111111]/10 pt-8">
              <p className="font-sans text-sm font-semibold text-[#111111]">Prefer to pick a time yourself?</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <CalendlyButton className="cursor-pointer rounded-full border border-[#111111]/20 bg-transparent px-6 py-3.5 font-sans text-sm font-semibold text-[#111111] transition hover:border-[#111111]/50" />
                <WhatsAppButton placement="book-a-demo" />
              </div>
            </div>
          </div>
          {LEADS_ENABLED ? (
            <DemoRequestForm />
          ) : (
            // Until Plunk is configured there is no form: book a call, WhatsApp or email instead.
            <div className="rounded-3xl border border-gray-200 bg-white p-8">
              <p className="font-sans text-xl font-black tracking-[-0.02em] text-[#111111]">Book a call with our team</p>
              <p className="mt-3 font-sans text-[15px] leading-relaxed text-gray-600">
                Pick a time that suits you, or email{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-primary-dark underline underline-offset-4">
                  {CONTACT_EMAIL}
                </a>{" "}
                and we&apos;ll arrange it.
              </p>
              <CalendlyButton className="mt-6 cursor-pointer rounded-full bg-primary px-6 py-3.5 font-sans text-sm font-semibold text-white hover:bg-primary-dark" />
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
