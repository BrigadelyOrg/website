"use client";

import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LuMenu } from "react-icons/lu";

import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { PLATFORM_GROUPS, PLATFORM_MENU, resourceGroups, SECTION_NAV } from "@/content/navigation";
import { SIGNIN_URL, SIGNUP_URL, TRIAL_CTA } from "@/lib/site";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2";

const isCurrentPath = (pathname, href) =>
  href.startsWith("/") && !href.includes("#") && (pathname === href || pathname.startsWith(`${href}/`));

/**
 * Mobile menu: a side sheet (Radix Dialog, which traps focus while open and
 * closes on Escape) with "The Platform" and "Resources" as collapsible
 * sections. The desktop menu (Nav.tsx) is in every page's HTML for crawlers;
 * this sheet only renders while open.
 */
const MobileNav = ({ solutionGroups = [], comparisons = [] }) => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(null);

  const onOpenChange = (next) => {
    setOpen(next);
    if (!next) setExpanded(null);
  };
  const closeMenu = () => onOpenChange(false);

  /** A list of menu links, each with its one-line subtitle. */
  const linkList = (items, labelledBy) => (
    <ul aria-labelledby={labelledBy} className="space-y-0.5">
      {items.map((item) => {
        const current = pathname === item.href;
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={closeMenu}
              aria-current={current ? "page" : undefined}
              className={`block rounded-lg px-2 py-2.5 transition-colors hover:bg-[#F5F5F5]/70 ${FOCUS_RING}`}
            >
              <span className={`block font-sans text-[15px] font-semibold ${current ? "text-primary-dark" : "text-[#0A0A0A]"}`}>
                {item.name}
              </span>
              {item.subtitle && <span className="block font-sans text-xs leading-snug text-gray-600">{item.subtitle}</span>}
            </Link>
          </li>
        );
      })}
    </ul>
  );

  /** Groups of links, each under a small uppercase heading. */
  const groupedLinks = (id, groups) =>
    groups.map((group, index) => {
      const headingId = `mobile-nav-${id}-${index}`;
      return (
        <div key={group.heading} className="mt-3 first:mt-0">
          <p id={headingId} className="px-2 pb-1 pt-2 font-sans text-[11px] font-bold uppercase tracking-[0.08em] text-gray-600">
            {group.heading}
          </p>
          {linkList(group.items, headingId)}
          {group.link && moreLink(group.link)}
        </div>
      );
    });

  /** A collapsible section of the menu: "platform" or "resources". */
  const section = (id, label, children) => {
    const isExpanded = expanded === id;
    const panelId = `mobile-nav-${id}`;
    return (
      <div className="border-b border-gray-100">
        <button
          type="button"
          aria-expanded={isExpanded}
          aria-controls={panelId}
          onClick={() => setExpanded(isExpanded ? null : id)}
          className={`flex w-full items-center justify-between py-4 text-left font-sans text-lg font-medium text-gray-800 ${FOCUS_RING}`}
        >
          {label}
          <ChevronDown
            aria-hidden="true"
            className={`h-5 w-5 text-gray-400 transition-transform duration-200 motion-reduce:transition-none ${isExpanded ? "rotate-180" : ""}`}
          />
        </button>
        <div id={panelId} hidden={!isExpanded} className="pb-4">
          {children}
        </div>
      </div>
    );
  };

  /** A labelled "see all" link under a section's links. */
  const moreLink = (link) => (
    <Link
      href={link.href}
      onClick={closeMenu}
      className={`mt-2 inline-flex items-center gap-1.5 rounded-sm px-2 font-sans text-sm font-semibold text-primary-dark ${FOCUS_RING}`}
    >
      {link.label} <span aria-hidden="true">→</span>
    </Link>
  );

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetTrigger aria-label="Open menu" className={`flex items-center justify-center rounded-sm ${FOCUS_RING}`}>
        <LuMenu aria-hidden="true" className="text-[28px] text-[#0A0A0A]" />
      </SheetTrigger>

      <SheetContent className="flex flex-col overflow-y-auto bg-white" side="right">
        <VisuallyHidden>
          <SheetTitle>Menu</SheetTitle>
        </VisuallyHidden>

        <div className="mt-10 mb-6">
          <Link href="/" onClick={closeMenu} className={`inline-block rounded-sm ${FOCUS_RING}`}>
            <Image src="/img/logo1.png" alt="Brigadely" width={120} height={40} />
          </Link>
        </div>

        <nav aria-label="Main" className="flex flex-col">
          {section(
            "platform",
            PLATFORM_MENU.heading,
            <>
              {groupedLinks("platform", PLATFORM_GROUPS)}
              {moreLink(PLATFORM_MENU.link)}
            </>,
          )}
          {/* With CMS pages in the "Who it's for" menu, it opens like the other sections. */}
          {solutionGroups.length > 0 && section("who", "Who it's for", groupedLinks("who", solutionGroups))}
          {(solutionGroups.length > 0 ? SECTION_NAV.filter((link) => link.href !== "/#who") : SECTION_NAV).map((link) => {
            // Current page: green, like the current page in the collapsible sections.
            const current = isCurrentPath(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                aria-current={current ? "page" : undefined}
                className={`border-b border-gray-100 py-4 font-sans text-lg font-medium transition-colors hover:text-primary ${
                  current ? "text-primary" : "text-gray-800"
                } ${FOCUS_RING}`}
              >
                {link.name}
              </Link>
            );
          })}
          {section("resources", "Resources", groupedLinks("resources", resourceGroups(comparisons)))}
        </nav>

        <div className="mt-auto flex flex-col items-center gap-4 pt-8">
          <Link
            href={SIGNIN_URL}
            target="_blank"
            className="font-sans text-sm font-medium text-gray-600 hover:text-gray-900"
          >
            Sign in
          </Link>
          <Link
            href={SIGNUP_URL}
            target="_blank"
            onClick={closeMenu}
            className="w-full rounded-lg bg-primary px-5 py-3 text-center font-sans font-semibold text-white transition duration-200 hover:opacity-90"
          >
            {TRIAL_CTA}
          </Link>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default MobileNav;
