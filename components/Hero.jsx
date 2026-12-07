import Link from "next/link";

import DemoLink from "@/components/cta/DemoLink";
import { EYEBROW } from "@/components/features/shared";
import HeroConsole from "@/components/home/HeroConsole";
import { Backdrop, BUTTON_PRIMARY, BUTTON_SECONDARY, H1, TrustedLogos } from "@/components/pages/styles";
import { LIVE_REMITTANCES } from "@/content/capabilities";
import { SIGNUP_URL, TRIAL_CTA } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * The home page hero: the promise on the left, a month's ledger on the right
 * (drawn in code, example figures), then the customer logos.
 */
const Hero = () => {
  return (
    <>
      <section className="relative overflow-hidden px-6 pb-20 pt-32 lg:pb-28 lg:pt-40">
        <Backdrop />
        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[minmax(0,10fr)_minmax(0,11fr)] lg:gap-14">
          <div>
            <p className={`${EYEBROW} text-primary-dark`}>The financial operating system for Nigerian businesses</p>
            <h1 className={cn(H1, "mt-5 text-[2.25rem] leading-[1.12] sm:text-[3rem] lg:text-[2.75rem] xl:text-[3rem]")}>
              Automated Payroll, Statutory Remittance &amp; Spend Management on One <span className="text-primary">Ledger.</span>
            </h1>
            <p className="mt-6 max-w-[34rem] font-sans text-lg leading-[1.55] text-gray-600">
              Pay staff, contractors and vendors, and remit and file {LIVE_REMITTANCES}, from a single ledger that
              records every payment as it happens.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href={SIGNUP_URL} target="_blank" rel="noopener" className={BUTTON_PRIMARY}>
                {TRIAL_CTA}
              </Link>
              <DemoLink className={BUTTON_SECONDARY} />
            </div>
            <p className="mt-4 font-sans text-sm text-gray-600">No commitment required.</p>
          </div>
          <div className="mx-auto w-full max-w-xl lg:max-w-none">
            <HeroConsole />
          </div>
        </div>
      </section>

      <TrustedLogos className="border-y border-gray-200" />
    </>
  );
};

export default Hero;
