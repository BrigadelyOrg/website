import Link from "next/link";

import DemoLink from "@/components/cta/DemoLink";
import Photo from "@/components/pages/Photo";
import ProductScreen from "@/components/pages/ProductScreen";
import { Backdrop, BUTTON_ON_DARK, BUTTON_PRIMARY, BUTTON_SECONDARY, GLASS } from "@/components/pages/styles";
import type { FeaturePageContent } from "@/content/featurePages";
import type { FeatureSlug, NavItem } from "@/content/navigation";
import { STOCK_IMAGES, type StockKey } from "@/content/stockImages";
import { SIGNUP_URL, TRIAL_CTA, TRIAL_DAYS } from "@/lib/site";
import { calculatePaye } from "@/lib/tax/ng-paye-2026";
import { cn } from "@/lib/utils";

import PaydayDemo, { type PaydayPerson } from "./PaydayDemo";
import { EYEBROW, EmphasisedText, ON_DARK_ACCENT } from "./shared";

/** The person each product page is about. Payroll has its own hero. */
const HERO_PHOTOS: Record<Exclude<FeatureSlug, "payroll">, StockKey> = {
  "statutory-compliance": "compliance-officer",
  "contractor-payments": "freelancer",
  "expense-management": "field-staff",
  "vendor-payments": "supplier",
  "asset-management": "staff-laptop",
};

type FeatureHeroProps = { page: FeaturePageContent; navItem: NavItem; product: FeatureSlug };

function HeroCopy({ page, navItem, dark = false, bodyClassName }: Omit<FeatureHeroProps, "product"> & { dark?: boolean; bodyClassName?: string }) {
  return (
    <>
      <p className={cn(EYEBROW, dark ? ON_DARK_ACCENT : "text-primary-dark")}>
        Platform / {navItem.name}
      </p>
      <h1 className={cn("mt-5 text-balance font-sans text-[2.5rem] font-bold leading-[1.1] sm:text-[3.25rem] lg:text-[3rem] xl:text-[3.5rem]", dark ? "text-white" : "text-ink")}>
        <EmphasisedText value={page.h1} emphasisClassName={dark ? ON_DARK_ACCENT : "text-primary"} />
      </h1>
      {page.subheading && <p className={cn("mt-5 font-sans text-xl font-semibold", dark ? "text-white" : "text-ink")}>{page.subheading}</p>}
      <p className={cn("mt-6 max-w-[34rem] font-sans text-lg leading-[1.55]", dark ? "text-white/80" : "text-gray-700", bodyClassName)}>{page.valueProp}</p>
      <div className="mt-9 flex flex-wrap items-center gap-3">
        <Link href={SIGNUP_URL} target="_blank" rel="noopener" className={BUTTON_PRIMARY}>
          {TRIAL_CTA}
        </Link>
        <DemoLink className={dark ? BUTTON_ON_DARK : BUTTON_SECONDARY} />
      </div>
      {/* Wording from the home page (its call to action and "How it works"). */}
      <p className={cn("mt-5 font-sans text-sm", dark ? "text-white/75" : "text-gray-700")}>{TRIAL_DAYS} days free. No commitment required.</p>
    </>
  );
}

/** Four of the example payroll's 24 staff: gross pay a month, and 8% of it as pension. */
const STAFF: { role: string; gross: number; photo: StockKey }[] = [
  { role: "Restaurant manager", gross: 420_000, photo: "restaurant-owner" },
  { role: "Designer", gross: 380_000, photo: "creative-director" },
  { role: "Stock supervisor", gross: 260_000, photo: "supplier" },
  { role: "Accounts assistant", gross: 240_000, photo: "founder-portrait" },
];

/** Net pay worked out with the PAYE calculator's own rules, so the example is right. */
const PAYDAY: PaydayPerson[] = STAFF.map(({ role, gross, photo }) => {
  const pension = gross * 0.08;
  const { monthlyTax } = calculatePaye({ annualGross: gross * 12, annualPension: pension * 12 });
  const { src, focus } = STOCK_IMAGES[photo];
  return { role, net: `₦${Math.round(gross - pension - monthlyTax).toLocaleString("en-NG")}`, photo: { src, focus } };
});

/**
 * The payroll page's hero. The photo has no frame: its lavender wall carries
 * on as the page's background, so the payroll manager sits between the words
 * and a small payroll the visitor can approve. From xl the photo is a fixed
 * size, placed from the middle of the window, which keeps the face clear of
 * both at every width; its edges fade into the wall. Below xl the words come
 * first, then the photo with the payroll under the face.
 */
function PayrollHero({ page, navItem }: Omit<FeatureHeroProps, "product">) {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(90deg,#ECEBF8_45%,#DDDAED_85%)] px-6 pt-16 lg:pt-[4.5rem]">
      <div className="mx-auto grid max-w-7xl xl:min-h-[44rem] xl:grid-cols-[minmax(0,32rem)_minmax(0,1fr)] xl:items-center">
        <div className="relative z-10 py-14 sm:py-16">
          <HeroCopy page={page} navItem={navItem} bodyClassName="xl:max-w-[28rem]" />
        </div>
        <div className="pb-14 xl:self-end xl:pb-10">
          <div className="relative -mx-6 h-[20rem] sm:h-[30rem] xl:absolute xl:bottom-0 xl:left-[calc(50%-32.5rem)] xl:mx-0 xl:h-[52.1rem] xl:w-[78rem] xl:[mask-composite:intersect] xl:[mask-image:linear-gradient(104deg,transparent_30%,black_41%),linear-gradient(90deg,black_84%,transparent_99%)]">
            <Photo name="payroll-lead" priority sizes="(min-width: 1200px) 78rem, 100vw" aspect={1.2} className="max-xl:!object-[38%_50%]" />
          </div>
          <div className={cn(GLASS, "relative z-10 mx-auto -mt-16 w-full max-w-[22.5rem] p-2 sm:-mt-28 xl:mx-0 xl:ml-auto xl:mt-0")}>
            <PaydayDemo people={PAYDAY} others={20} total="₦6,126,800" staff={24} />
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * The other product heroes: the words on one half, and on the other, out to
 * the edge of the window, a photo of the person the product is for with its
 * screen in front. `heroLayout` puts the photo left or right, or the words on
 * Brand Black.
 */
export default function FeatureHero({ page, navItem, product }: FeatureHeroProps) {
  if (product === "payroll") return <PayrollHero page={page} navItem={navItem} />;

  const dark = page.heroLayout === "dark";
  const reversed = page.heroLayout === "split-reversed";
  return (
    <section className={cn("relative overflow-hidden pt-16 lg:pt-[4.5rem]", dark ? "bg-ink" : "bg-gray-100")}>
      <Backdrop tone={dark ? "dark" : "light"} />
      <div className="relative px-6">
        <div className="mx-auto grid max-w-7xl lg:min-h-[44rem] lg:grid-cols-2">
          <div className={cn("self-center py-14 sm:py-16 lg:py-20", reversed ? "lg:col-start-2 lg:pl-16 xl:pl-20" : "lg:pr-16 xl:pr-20")}>
            <HeroCopy page={page} navItem={navItem} dark={dark} />
          </div>
        </div>
      </div>
      {/* Half the window from lg. Below that the screen hangs off the photo's bottom edge, so it never reaches the face. */}
      <div className={cn("relative lg:absolute lg:bottom-0 lg:top-[4.5rem] lg:w-1/2", reversed ? "lg:left-0" : "lg:right-0")}>
        <div className="relative h-[23rem] sm:h-[34rem] lg:h-full">
          <Photo name={HERO_PHOTOS[product]} priority sizes="(min-width: 960px) 50vw, 100vw" aspect={0.95} />
        </div>
        <div
          className={cn(
            "relative mx-auto -mt-16 w-[calc(100%-3rem)] max-w-[22rem] pb-12 sm:-mt-32 lg:absolute lg:bottom-10 lg:mx-0 lg:mt-0 lg:pb-0",
            reversed ? "lg:right-10" : "lg:left-10",
          )}
        >
          <div className={cn(GLASS, "p-2")}>
            <ProductScreen name={product} priority />
          </div>
        </div>
      </div>
    </section>
  );
}
