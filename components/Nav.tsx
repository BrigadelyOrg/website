"use client";

import { ChevronDown, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type FocusEvent } from "react";

import {
  PLATFORM_GROUPS,
  PLATFORM_MENU,
  resourceGroups,
  SECTION_NAV,
  type NavGroup,
  type NavItem,
} from "@/content/navigation";

type MenuId = "platform" | "who" | "resources";

const PANEL_IDS: Record<MenuId, string> = {
  platform: "nav-platform-menu",
  who: "nav-who-menu",
  resources: "nav-resources-menu",
};

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2";

const isCurrentPath = (pathname: string, href: string) =>
  href.startsWith("/") && !href.includes("#") && (pathname === href || pathname.startsWith(`${href}/`));

/**
 * Menus stay in the DOM when closed (hidden with CSS `visibility`, not
 * unmounted), so every page's server-rendered HTML links to every page in
 * them. `invisible` also takes closed links out of the tab order.
 */
const panelState = (open: boolean) =>
  open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0";

const PANEL_MOTION = "transition-[opacity,transform,visibility] duration-150 motion-reduce:transition-none";

/** A wide panel, positioned against the header bar (Header.jsx), not its button. */
const WIDE_PANEL = `pointer-events-none absolute inset-x-0 top-full whitespace-normal pt-1 ${PANEL_MOTION}`;
const PANEL_CARD =
  "pointer-events-auto overflow-hidden rounded-xl border border-gray-200 bg-white shadow-[0_24px_64px_-24px_rgba(10,10,10,0.3)]";

function MenuLink({ item, pathname, onNavigate }: { item: NavItem; pathname: string; onNavigate: () => void }) {
  const current = pathname === item.href;
  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={current ? "page" : undefined}
      className={`group block rounded-lg px-3 py-2.5 transition-colors hover:bg-[#F5F5F5]/70 ${FOCUS_RING}`}
    >
      <span
        className={`block font-sans text-[15px] font-semibold leading-snug transition-colors group-hover:text-primary-dark ${
          current ? "text-primary-dark" : "text-[#0A0A0A]"
        }`}
      >
        {item.name}
      </span>
      {item.subtitle && <span className="mt-0.5 block font-sans text-[13px] leading-snug text-gray-600">{item.subtitle}</span>}
    </Link>
  );
}

/** One column of a menu: an uppercase heading over a hairline, then its links. */
function MenuColumn({ group, pathname, onNavigate }: { group: NavGroup; pathname: string; onNavigate: () => void }) {
  const headingId = useId();
  return (
    <div className="min-w-0">
      <p
        id={headingId}
        className="mx-3 border-b border-gray-200 pb-3 font-sans text-[11px] font-bold uppercase tracking-[0.08em] text-gray-600"
      >
        {group.heading}
      </p>
      <ul aria-labelledby={headingId} className="mt-2 space-y-0.5">
        {group.items.map((item) => (
          <li key={item.href}>
            <MenuLink item={item} pathname={pathname} onNavigate={onNavigate} />
          </li>
        ))}
      </ul>
      {group.link && (
        <Link
          href={group.link.href}
          onClick={onNavigate}
          className={`mx-3 mt-2 inline-flex items-center gap-1.5 rounded-sm font-sans text-sm font-semibold text-primary-dark hover:underline ${FOCUS_RING}`}
        >
          {group.link.label} <span aria-hidden="true">→</span>
        </Link>
      )}
    </div>
  );
}

/** The strip along the bottom of a wide panel: a few shortcuts and a Close button. */
function PanelFooter({
  links,
  onNavigate,
  onClose,
}: {
  links: readonly { label: string; href: string }[];
  onNavigate: () => void;
  onClose: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-6 bg-[#F5F5F5] px-8 py-3.5">
      <ul className="flex items-center divide-x divide-[#0A0A0A]/15">
        {links.map((link) => (
          <li key={link.href} className="px-4 first:pl-0">
            <Link
              href={link.href}
              onClick={onNavigate}
              className={`rounded-sm font-sans text-[13px] font-semibold text-[#0A0A0A] hover:text-primary-dark ${FOCUS_RING}`}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={onClose}
        className={`inline-flex items-center gap-1.5 rounded-sm font-sans text-[13px] font-semibold text-[#0A0A0A] hover:text-primary-dark ${FOCUS_RING}`}
      >
        <X aria-hidden="true" className="h-4 w-4" strokeWidth={2.25} />
        Close
      </button>
    </div>
  );
}

const PLATFORM_FOOTER = [
  { label: "See how it works", href: "/#how-it-works" },
  { label: "Pricing", href: "/pricing" },
  { label: "Book a demo", href: "/book-a-demo" },
];
/** Under "Who it's for" and "Resources". */
const WHO_FOOTER = [
  { label: "Book a demo", href: "/book-a-demo" },
  { label: "Pricing", href: "/pricing" },
];

/**
 * Desktop navigation: "The Platform", "Who it's for" (from the CMS, when it
 * has published pages) and "Resources" menus, and the top-level links. Each
 * menu is a disclosure: a <button> with `aria-expanded`/`aria-controls` that
 * opens and closes with Enter or Space. Escape closes it and returns focus to
 * its button; a click outside, tabbing out of it, or its Close button closes
 * it too.
 */
const Nav = ({ solutionGroups = [], comparisons = [] }: { solutionGroups?: readonly NavGroup[]; comparisons?: readonly NavItem[] }) => {
  const pathname = usePathname();
  const [open, setOpen] = useState<MenuId | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const triggers = useRef<Record<MenuId, HTMLButtonElement | null>>({ platform: null, who: null, resources: null });
  const hasWhoMenu = solutionGroups.length > 0;
  const resources = resourceGroups(comparisons);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(null);
      triggers.current[open]?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  const toggle = (menu: MenuId) => setOpen((current) => (current === menu ? null : menu));
  const closeMenus = () => setOpen(null);
  /** The Close button: close, and put focus back on the menu's button. */
  const closeAndReturn = (menu: MenuId) => () => {
    setOpen(null);
    triggers.current[menu]?.focus();
  };

  /** Focus moved to something outside this menu (e.g. Tab past its last link). */
  const closeOnFocusOut = (menu: MenuId) => (event: FocusEvent<HTMLLIElement>) => {
    const next = event.relatedTarget as Node | null;
    if (next && !event.currentTarget.contains(next)) setOpen((current) => (current === menu ? null : current));
  };

  const trigger = (menu: MenuId, label: string, groups: readonly NavGroup[]) => {
    const expanded = open === menu;
    const inSection = groups.some((group) => group.items.some((item) => isCurrentPath(pathname, item.href)));
    return (
      <button
        ref={(element) => {
          triggers.current[menu] = element;
        }}
        type="button"
        aria-expanded={expanded}
        aria-controls={PANEL_IDS[menu]}
        onClick={() => toggle(menu)}
        className={`flex items-center gap-1 rounded-sm font-sans text-[15px] font-medium transition-colors duration-200 hover:text-ink ${
          expanded || inSection ? "text-ink" : "text-gray-600"
        } ${FOCUS_RING}`}
      >
        {label}
        <ChevronDown
          aria-hidden="true"
          className={`h-3.5 w-3.5 transition-transform duration-200 motion-reduce:transition-none ${expanded ? "rotate-180" : ""}`}
          strokeWidth={2.5}
        />
      </button>
    );
  };

  // With the CMS menu, "Who it's for" becomes a menu instead of a link to the home page section.
  const sectionLinks = hasWhoMenu ? SECTION_NAV.filter((link) => link.href !== "/#who") : SECTION_NAV;

  return (
    <nav ref={navRef} aria-label="Main">
      {/* nowrap keeps each top-level label on one line; the menus below reset it so their text wraps. */}
      <ul className="flex items-center gap-5 whitespace-nowrap xl:gap-7">
        {/* The Platform */}
        <li onBlur={closeOnFocusOut("platform")}>
          {trigger("platform", PLATFORM_MENU.heading, PLATFORM_GROUPS)}
          <div id={PANEL_IDS.platform} className={`${WIDE_PANEL} ${panelState(open === "platform")}`}>
            <div className={PANEL_CARD}>
              <div className="grid grid-cols-[17rem_1fr_1fr] gap-8 p-8 xl:grid-cols-[19rem_1fr_1fr]">
                <div className="flex flex-col rounded-xl bg-[#F5F5F5] p-6">
                  <p className="font-sans text-base font-bold tracking-[-0.01em] text-[#0A0A0A]">{PLATFORM_MENU.heading}</p>
                  <p className="mt-2 font-sans text-[13px] leading-relaxed text-gray-600">{PLATFORM_MENU.subtext}</p>
                  <div className="mt-5 rounded-lg bg-white/70 p-3">
                    <Image
                      src={PLATFORM_MENU.preview.src}
                      alt={PLATFORM_MENU.preview.alt}
                      width={PLATFORM_MENU.preview.width}
                      height={PLATFORM_MENU.preview.height}
                      sizes="200px"
                      className="mx-auto h-28 w-auto"
                    />
                  </div>
                </div>
                {PLATFORM_GROUPS.map((group) => (
                  <MenuColumn key={group.heading} group={group} pathname={pathname} onNavigate={closeMenus} />
                ))}
              </div>
              <PanelFooter links={PLATFORM_FOOTER} onNavigate={closeMenus} onClose={closeAndReturn("platform")} />
            </div>
          </div>
        </li>

        {/* Who it's for: groups and pages from Website pages → Who it's for menu in the CMS */}
        {hasWhoMenu && (
          <li onBlur={closeOnFocusOut("who")}>
            {trigger("who", "Who it's for", solutionGroups)}
            <div id={PANEL_IDS.who} className={`${WIDE_PANEL} ${panelState(open === "who")}`}>
              <div className={PANEL_CARD}>
                <div
                  className="grid gap-8 p-8"
                  style={{ gridTemplateColumns: `repeat(${Math.max(solutionGroups.length, 3)}, minmax(0, 1fr))` }}
                >
                  {solutionGroups.map((group) => (
                    <MenuColumn key={group.heading} group={group} pathname={pathname} onNavigate={closeMenus} />
                  ))}
                </div>
                <PanelFooter links={WHO_FOOTER} onNavigate={closeMenus} onClose={closeAndReturn("who")} />
              </div>
            </div>
          </li>
        )}

        {sectionLinks.map((link) => {
          // Current page: the same dark text as a menu button whose section you're in.
          const current = isCurrentPath(pathname, link.href);
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={current ? "page" : undefined}
                className={`rounded-sm font-sans text-[15px] font-medium transition-colors duration-200 hover:text-ink ${
                  current ? "text-ink" : "text-gray-600"
                } ${FOCUS_RING}`}
              >
                {link.name}
              </Link>
            </li>
          );
        })}

        {/* Resources: Learn, the Brigadely advantage (competitor pages from the CMS) and Tools */}
        <li onBlur={closeOnFocusOut("resources")}>
          {trigger("resources", "Resources", resources)}
          <div id={PANEL_IDS.resources} className={`${WIDE_PANEL} ${panelState(open === "resources")}`}>
            <div className={PANEL_CARD}>
              <div className="grid grid-cols-3 gap-8 p-8">
                {resources.map((group) => (
                  <MenuColumn key={group.heading} group={group} pathname={pathname} onNavigate={closeMenus} />
                ))}
              </div>
              <PanelFooter links={WHO_FOOTER} onNavigate={closeMenus} onClose={closeAndReturn("resources")} />
            </div>
          </div>
        </li>
      </ul>
    </nav>
  );
};

export default Nav;
