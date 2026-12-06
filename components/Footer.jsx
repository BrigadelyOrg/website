import Image from "next/image";
import Link from "next/link";

import CookieSettingsButton from "@/components/consent/CookieSettingsButton";
import WhatsAppButton from "@/components/cta/WhatsAppButton";
import EmailCapture from "@/components/leads/EmailCapture";
import { FEATURE_NAV_ITEMS, SWITCH_NAV } from "@/content/navigation";
import { LEADS_ENABLED } from "@/lib/leads/enabled";
import { TAX_TOOLS_ENABLED } from "@/lib/tools";

import Socials from "./Socials";

const FOCUS = "rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white";
const LINK = `font-sans text-[15px] leading-6 text-brand-100 transition-colors hover:text-white ${FOCUS}`;

// Section anchors are prefixed with "/" so they resolve to the home page from
// any route (e.g. /blog), not to a missing anchor on the current page.
const PLATFORM = FEATURE_NAV_ITEMS.map((item) => ({ label: item.name, href: item.href }));
const RESOURCES = [
  { label: "Blog", href: "/blog" },
  { label: "Glossary", href: "/glossary" },
  // The calculators can be switched off (lib/tools.ts); the estimator is always on /pricing.
  TAX_TOOLS_ENABLED ? { label: "Free tools", href: "/tools" } : { label: "Cost estimator", href: "/pricing#estimator" },
  { label: "FAQ", href: "/#faqs" },
  { label: SWITCH_NAV.name, href: SWITCH_NAV.href },
];
const COMPANY = [
  { label: "Pricing", href: "/pricing" },
  { label: "Book a demo", href: "/book-a-demo" },
  { label: "Contact", href: "mailto:info@brigadely.com" },
];

const Column = ({ heading, links, children }) => (
  <div>
    <h2 className="font-sans text-[15px] font-semibold leading-6 text-white">{heading}</h2>
    <ul className="mt-4 space-y-3">
      {links.map((link) => (
        <li key={link.href}>
          <Link href={link.href} className={LINK}>
            {link.label}
          </Link>
        </li>
      ))}
      {children}
    </ul>
  </div>
);

/**
 * The footer: the logo, the monthly email, the site's links and the small
 * print, on deep green under a band of the category colours.
 * `solutionGroups` is the CMS "Who it's for" menu (lib/pages/menu.ts); its
 * column is left out until a solution page is published.
 */
const Footer = ({ solutionGroups = [] }) => {
  const solutions = solutionGroups.flatMap((group) => group.items.map((item) => ({ label: item.name, href: item.href })));
  return (
    <footer className="relative bg-brand-900 px-6">
      {/* The bar from the top of the ledger: where the month's money went, in the category colours. */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 flex h-2">
        <span className="flex-[62] bg-josh" />
        <span className="flex-[17] bg-kim" />
        <span className="flex-[12] bg-bud" />
        <span className="flex-[9] bg-brand-500" />
      </div>
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-14 py-16 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-20 lg:py-20">
          <div>
            <Link href="/" className={`inline-block ${FOCUS}`}>
              <Image src="/img/logo1.png" alt="Brigadely" width={1334} height={341} sizes="132px" className="h-8 w-auto brightness-0 invert" />
            </Link>
            <p className="mt-5 max-w-[26ch] font-sans text-[15px] leading-6 text-brand-100">The financial operating system for African businesses.</p>
            {LEADS_ENABLED && <EmailCapture variant="newsletter" placement="footer" tone="dark" className="mt-10 max-w-md" />}
          </div>
          <nav aria-label="Footer" className={`grid grid-cols-2 gap-x-8 gap-y-10 ${solutions.length > 0 ? "sm:grid-cols-4" : "sm:grid-cols-3"}`}>
            <Column heading="Platform" links={PLATFORM} />
            {solutions.length > 0 && <Column heading="Who it's for" links={solutions} />}
            <Column heading="Resources" links={RESOURCES} />
            <Column heading="Company" links={COMPANY}>
              <li className="empty:hidden">
                <WhatsAppButton placement="footer" label="WhatsApp group" variant="link" className={LINK} />
              </li>
            </Column>
          </nav>
        </div>

        <div className="flex flex-col-reverse gap-6 border-t border-white/15 py-8 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 font-sans text-sm leading-6 text-brand-100">
            <li>&copy; {new Date().getFullYear()} Brigadely, Ibadan, Nigeria</li>
            <li>
              <Link href="/privacy" className={`hover:text-white ${FOCUS}`}>Privacy</Link>
            </li>
            <li>
              <Link href="/terms" className={`hover:text-white ${FOCUS}`}>Terms</Link>
            </li>
            <li>
              <CookieSettingsButton className={`hover:text-white ${FOCUS}`} />
            </li>
          </ul>
          <Socials iconStyles="text-brand-100 text-lg hover:text-white" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
