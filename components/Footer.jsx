import Image from "next/image";
import Link from "next/link";
import React from "react";
import Socials from "./Socials";
import CookieSettingsButton from "@/components/consent/CookieSettingsButton";
import WhatsAppButton from "@/components/cta/WhatsAppButton";
import EmailCapture from "@/components/leads/EmailCapture";
import { LEADS_ENABLED } from "@/lib/leads/enabled";
import { FEATURE_NAV_ITEMS } from "@/content/navigation";
import { TAX_TOOLS_ENABLED } from "@/lib/tools";

// Section anchors are prefixed with "/" so they resolve to the home page from
// any route (e.g. /blog), not to a missing anchor on the current page.
const footerLinks = {
  // The six feature pages, named as in the header menu (content/navigation.ts).
  Platform: FEATURE_NAV_ITEMS.map((item) => ({ label: item.name, href: item.href })),
  Company: [
    { label: "Pricing", href: "/pricing" },
    { label: "Book a demo", href: "/book-a-demo" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "mailto:info@brigadely.com" },
  ],
  // One link per destination, named for what it opens.
  Resources: [
    { label: "Glossary", href: "/glossary" },
    { label: "Cost estimator", href: "/pricing#estimator" },
    // The calculators 404 until NEXT_PUBLIC_ENABLE_TAX_TOOLS is on (lib/tools.ts).
    ...(TAX_TOOLS_ENABLED ? [{ label: "Free tools", href: "/tools" }] : []),
    { label: "FAQ", href: "/#faqs" },
  ],
  Legal: [
    { label: "Privacy policy", href: "/privacy" },
    { label: "Terms of service", href: "/terms" },
  ],
};

const Footer = () => {
  return (
    <footer className="bg-[#111111] text-gray-400 py-16 px-6 md:px-20">
      <div className="max-w-7xl mx-auto">

        {/* Top: brand + links */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-10 mb-16 pb-16 border-b border-white/10">

          {/* Brand column */}
          <div className="md:col-span-2 space-y-5">
            <Link href="/">
              <Image
                src="/img/logo1.png"
                alt="Brigadely"
                width={110}
                height={36}
                className="brightness-0 invert opacity-90"
              />
            </Link>
            <p className="text-sm leading-relaxed text-gray-400 max-w-xs">
              The financial operating system for African businesses. Payroll,
              statutory compliance, vendor payments, and more on one ledger,
              built for business.
            </p>
            <div className="space-y-1.5">
              <p className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">Contact</p>
              <a
                href="mailto:info@brigadely.com"
                className="text-sm text-gray-400 hover:text-white transition-colors duration-200 block"
              >
                info@brigadely.com
              </a>
              <p className="text-sm text-gray-400">Ibadan, Nigeria</p>
            </div>
            <WhatsAppButton
              placement="footer"
              className="border-white/20 bg-transparent px-5 py-2.5 text-white hover:border-white/50"
            />
            <Socials iconStyles="text-gray-400 text-base hover:text-white" />
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h2 className="font-sans text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-5">
                {category}
              </h2>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter: the low-effort way to stay in touch, on every page. */}
        {LEADS_ENABLED && (
          <div className="mb-12 max-w-xl">
            <EmailCapture variant="newsletter" placement="footer" tone="dark" />
          </div>
        )}

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs text-gray-400">
          <p>
            &copy; 2026 Brigadely. All rights reserved. ·{" "}
            <CookieSettingsButton className="underline-offset-4 hover:text-white hover:underline" />
          </p>
          <p>The financial operating system for African businesses.</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
