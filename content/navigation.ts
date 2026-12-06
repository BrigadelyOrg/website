/**
 * Site navigation copy: the six product feature pages and the Resources links.
 * The header mega-menu, the mobile menu, the footer, the home page Platform
 * cards and the feature pages all read the names from here, so a module is
 * called the same thing everywhere.
 *
 * Feature page copy (headlines, cards, FAQs) lives in content/featurePages.ts.
 */
import {
  Banknote,
  Globe,
  Package,
  Receipt,
  ShieldCheck,
  Truck,
  type LucideIcon,
} from "lucide-react";

import { TAX_TOOLS_ENABLED } from "@/lib/tools";

export const FEATURE_SLUGS = [
  "payroll",
  "statutory-compliance",
  "contractor-payments",
  "expense-management",
  "vendor-payments",
  "asset-management",
] as const;

export type FeatureSlug = (typeof FEATURE_SLUGS)[number];

export type NavItem = {
  name: string;
  href: string;
  /** One line under the name in the menus. */
  subtitle?: string | null;
  /** Used by the product page switcher; the menus show text only. */
  icon?: LucideIcon;
};

export const FEATURE_NAV: Record<FeatureSlug, NavItem & { subtitle: string; icon: LucideIcon }> = {
  payroll: {
    name: "Payroll",
    href: "/payroll",
    subtitle: "Gross-to-net runs, payslips & payouts",
    icon: Banknote,
  },
  "statutory-compliance": {
    name: "Statutory Compliance",
    href: "/statutory-compliance",
    subtitle: "PAYE & pension remittance",
    icon: ShieldCheck,
  },
  "contractor-payments": {
    name: "Contractor Payments",
    href: "/contractor-payments",
    subtitle: "Naira & cross-border USDC payouts",
    icon: Globe,
  },
  "expense-management": {
    name: "Expense Management",
    href: "/expense-management",
    subtitle: "Approvals, spend policies & reimbursements",
    icon: Receipt,
  },
  "vendor-payments": {
    name: "Vendor Payments",
    href: "/vendor-payments",
    subtitle: "Invoice checks & WHT compliance",
    icon: Truck,
  },
  "asset-management": {
    name: "Asset Management",
    href: "/asset-management",
    subtitle: "Asset register, depreciation & disposals",
    icon: Package,
  },
};

/** The six feature pages in menu order. */
export const FEATURE_NAV_ITEMS = FEATURE_SLUGS.map((slug) => FEATURE_NAV[slug]);

/** "The Platform" menu's two columns. */
export const PLATFORM_GROUPS: readonly NavGroup[] = [
  { heading: "Pay people", items: [FEATURE_NAV.payroll, FEATURE_NAV["statutory-compliance"], FEATURE_NAV["contractor-payments"]] },
  { heading: "Control spend", items: [FEATURE_NAV["expense-management"], FEATURE_NAV["vendor-payments"], FEATURE_NAV["asset-management"]] },
];

/** The left panel of "The Platform" mega-menu. */
export const PLATFORM_MENU = {
  heading: "The Platform",
  subtext:
    "Every payment out of your business - staff, contractors, vendors and statutory obligations on one ledger.",
  // Reuses the home page hero's dashboard image (public/img/multi-image.png).
  preview: {
    src: "/img/multi-image.png",
    alt: "Brigadely payments and payroll screens on laptop and tablet",
    width: 2938,
    height: 2463,
  },
  link: { label: "See how it works", href: "/#how-it-works" },
} as const;

export type NavGroup = {
  heading: string;
  items: readonly NavItem[];
  /** An optional "see all" link under the group's items. */
  link?: { label: string; href: string };
};

/**
 * The Resources menu, in two groups. The calculators (and the /tools index)
 * only appear once NEXT_PUBLIC_ENABLE_TAX_TOOLS is on (lib/tools.ts), since
 * their pages 404 until then; the cost estimator on /pricing is always live.
 */
export const RESOURCE_GROUPS: readonly NavGroup[] = [
  {
    heading: "Learn",
    items: [
      { name: "Blog", href: "/blog", subtitle: "Guides & compliance updates" },
      { name: "Glossary", href: "/glossary", subtitle: "Payroll, tax & finance definitions" },
    ],
  },
  {
    heading: "Tools",
    items: [
      {
        name: "Cost estimator",
        href: "/pricing#estimator",
        subtitle: "Your monthly Brigadely cost by team size",
      },
      ...(TAX_TOOLS_ENABLED
        ? [
            {
              name: "PAYE calculator",
              href: "/tools/paye-calculator",
              subtitle: "PAYE and take-home pay under the 2026 rules",
            },
            {
              name: "Employee cost calculator",
              href: "/tools/employee-cost-calculator",
              subtitle: "What a hire costs your business each month",
            },
          ]
        : []),
    ],
    link: TAX_TOOLS_ENABLED ? { label: "All free tools", href: "/tools" } : undefined,
  },
];

/** Every Resources link, ungrouped (the menu button uses it to show the current section). */
export const RESOURCE_NAV: readonly NavItem[] = RESOURCE_GROUPS.flatMap((group) => group.items);

/**
 * The header's top-level links: home page sections and the pricing page. The
 * leading "/" makes the section links work from any page, not only the home
 * page. A page link (no "#") shows as current while you're on that page.
 */
export const SECTION_NAV = [
  { name: "Who it's for", href: "/#who" },
  { name: "How it works", href: "/#how-it-works" },
  { name: "Pricing", href: "/pricing" },
  { name: "FAQ", href: "/#faqs" },
] as const;
