import Image from "next/image";
import Link from "next/link";

import DemoLink from "@/components/cta/DemoLink";
import { EYEBROW } from "@/components/features/shared";
import { HERO_PILLS } from "@/components/pages/solutions/ProductPreview";
import { LedgerCard } from "@/components/pages/solutions/SolutionSections";
import { BUTTON_PRIMARY, BUTTON_SECONDARY, GLASS_PILL, GridBackdrop, TrustedLogos } from "@/components/pages/styles";
import { LIVE_REMITTANCES } from "@/content/capabilities";
import { STOCK_IMAGES } from "@/content/stockImages";
import { SIGNUP_URL, TRIAL_CTA } from "@/lib/site";

const PHOTO = STOCK_IMAGES.home;

/**
 * The home page hero: the promise on the left; on the right a photo with the
 * ledger and a status pill laid over it (drawn in code, example figures), then
 * the customer logos.
 */
const Hero = () => {
  return (
    <>
      <section className="relative overflow-hidden bg-[#F4EFE4] px-6 pb-24 pt-32 lg:pb-28 lg:pt-40">
        <GridBackdrop />
        <div className="relative mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-12">
          <div>
            <p className={`${EYEBROW} text-primary-dark`}>The financial operating system for African businesses</p>
            <h1 className="mt-6 text-balance font-sans text-[2.9rem] font-black leading-[0.95] tracking-[-0.035em] text-[#111111] sm:text-6xl lg:text-[4.25rem]">
              Every payment out of your business, on one <span className="text-primary">ledger.</span>
            </h1>
            <p className="mt-7 max-w-lg font-sans text-lg leading-relaxed text-gray-700">
              Pay staff, contractors and vendors, and remit and file {LIVE_REMITTANCES}, from a single ledger that
              records every payment as it happens.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link href={SIGNUP_URL} target="_blank" rel="noopener" className={BUTTON_PRIMARY}>
                {TRIAL_CTA}
              </Link>
              <DemoLink className={BUTTON_SECONDARY} />
            </div>
            <p className="mt-4 font-sans text-xs text-gray-600">No commitment required.</p>
          </div>

          <div className="relative mx-auto w-full max-w-md pb-24 lg:max-w-none lg:pb-12 lg:pl-8">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-[#E9E2D3]">
              <Image
                src={PHOTO.src}
                alt={PHOTO.alt}
                fill
                priority
                sizes="(min-width: 1152px) 30rem, (min-width: 960px) 40vw, 100vw"
                className="object-cover object-[32%_center]"
              />
            </div>
            <div
              role="img"
              aria-label="Illustration: a Brigadely ledger with this month's salaries, PAYE and pension, supplier and contractor payments"
              className="absolute -left-3 bottom-0 w-[88%] sm:-left-10 lg:-left-10 lg:w-[66%]"
            >
              <div aria-hidden="true">
                <LedgerCard products={["payroll", "statutory-compliance", "vendor-payments", "contractor-payments"]} />
              </div>
            </div>
            <p aria-hidden="true" className={`${GLASS_PILL} absolute right-4 top-5 tabular-nums`}>
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              {HERO_PILLS.paye}
            </p>
          </div>
        </div>
      </section>

      <TrustedLogos className="border-b border-gray-100" />
    </>
  );
};

export default Hero;
