"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import Nav from "./Nav";
import MobileNav from "./MobileNav";
import Image from "next/image";
import { SIGNIN_URL, SIGNUP_URL, TRIAL_CTA } from "@/lib/site";

const subscribeToScroll = (onChange) => {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
};
const isScrolled = () => window.scrollY > 40;

/** One request per visit, shared by every page opened in it. */
let menuRequest = null;
const loadMenu = () =>
  (menuRequest ??= fetch("/api/menu")
    .then((response) => (response.ok ? response.json() : null))
    .catch(() => null));

/**
 * `solutionGroups` and `comparisons`: the CMS "Who it's for" menu and the
 * competitor pages under Resources, loaded by the layout (lib/pages/menu.ts).
 * They are empty in pages prebuilt by a deploy until they regenerate, so then
 * the header fetches them itself.
 */
const Header = ({ solutionGroups: initialGroups = [], comparisons: initialComparisons = [] }) => {
  const [loaded, setLoaded] = useState(null);
  const solutionGroups = initialGroups.length > 0 ? initialGroups : (loaded?.solutionGroups ?? []);
  const comparisons = initialComparisons.length > 0 ? initialComparisons : (loaded?.comparisons ?? []);

  useEffect(() => {
    if (initialGroups.length > 0) return;
    let active = true;
    loadMenu().then((menus) => {
      if (active) setLoaded(menus);
    });
    return () => {
      active = false;
    };
  }, [initialGroups.length]);

  const pathname = usePathname();
  const isHomePage = pathname === "/";
  // Read from the page each time, never remembered: the header stays mounted from
  // page to page, and only the top of the home page has room for a clear one.
  const scrolled = useSyncExternalStore(subscribeToScroll, isScrolled, () => false);
  const solid = !isHomePage || scrolled;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b px-6 transition-colors duration-200 ${
        solid ? "border-gray-200 bg-white" : "border-transparent bg-transparent"
      }`}
    >
      {/* relative: the wide menus (Nav.tsx) open below this bar, at its width. */}
      <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 lg:h-[4.5rem]">
        <Link href="/" className="shrink-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4">
          <Image src="/img/logo1.png" alt="Brigadely" width={118} height={30} priority />
        </Link>

        {/* Desktop nav. Rendered at every width (hidden with CSS below 1080px, where it no longer fits), so the
            server HTML always carries the full menu for crawlers. */}
        <div className="hidden flex-1 justify-start pl-6 min-[1080px]:flex">
          <Nav solutionGroups={solutionGroups} comparisons={comparisons} />
        </div>

        <div className="hidden shrink-0 items-center gap-2 min-[1080px]:flex">
          <Link
            href={SIGNIN_URL}
            target="_blank"
            rel="noopener"
            className="rounded-lg px-4 py-2.5 font-sans text-[15px] font-medium text-ink transition-colors hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Sign in
          </Link>
          <Link
            href={SIGNUP_URL}
            target="_blank"
            rel="noopener"
            className="whitespace-nowrap rounded-lg bg-primary px-4 py-2.5 font-sans text-[15px] font-semibold text-white transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            {TRIAL_CTA}
          </Link>
        </div>

        <div className="min-[1080px]:hidden">
          <MobileNav solutionGroups={solutionGroups} comparisons={comparisons} />
        </div>
      </div>
    </header>
  );
};

export default Header;
