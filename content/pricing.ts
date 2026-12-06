import {
  BadgeCheck,
  Building2,
  CalendarCheck,
  Headset,
  Lock,
  PiggyBank,
  ReceiptText,
  Wallet,
  type LucideIcon,
} from "lucide-react";

import { TRIAL_LABEL } from "../lib/site";

/**
 * Everything on /pricing. Each fact has one home on the page:
 *
 * - PLANS: the plan grid (each plan's price and fees, by team size).
 * - EVERY_PLAN_RULES: rules that apply to every plan (large transfers, what
 *   annual billing discounts, VAT), in a strip under the grid.
 * - INCLUDED: what every plan comes with, beyond the grid.
 * - workedExample(): the breakdown card, computed from PLANS.
 * - estimateMonthlyCost(): the cost estimate for a team size, computed from PLANS.
 *
 * Prices are in Nigerian Naira and exclude 7.5% VAT. Never show Brigadely's
 * own costs (provider or processing fees) here.
 */

export type Plan = {
  name: "Starter" | "Growth" | "Scale";
  /** Team sizes the plan covers (employees paid), inclusive. The ranges meet without gaps. */
  minStaff: number;
  maxStaff: number;
  /** Monthly amounts in Naira. */
  platformFee: number;
  perEmployee: number;
  extraLogin: number;
  loginsIncluded: number;
  /** Per transaction, in Naira. */
  transferOut: number;
  paymentIn: number;
  /** PAYE remittance coverage. */
  paye: "one-state" | "all-states";
  /** Percentage saved by paying a year up front. */
  yearlySaving: number;
  /** The plan whose button is filled in (the worked example's plan). */
  featured?: boolean;
};

export const PLANS: readonly Plan[] = [
  {
    name: "Starter",
    minStaff: 1,
    maxStaff: 20,
    platformFee: 20_000,
    perEmployee: 2_800,
    loginsIncluded: 3,
    extraLogin: 2_500,
    transferOut: 70,
    paymentIn: 200,
    paye: "one-state",
    yearlySaving: 5,
  },
  {
    name: "Growth",
    minStaff: 21,
    maxStaff: 60,
    platformFee: 27_000,
    perEmployee: 2_500,
    loginsIncluded: 8,
    extraLogin: 2_000,
    transferOut: 50,
    paymentIn: 150,
    paye: "all-states",
    yearlySaving: 7,
    featured: true,
  },
  {
    name: "Scale",
    minStaff: 61,
    maxStaff: 200,
    platformFee: 45_000,
    perEmployee: 2_000,
    loginsIncluded: 15,
    extraLogin: 1_500,
    transferOut: 30,
    paymentIn: 110,
    paye: "all-states",
    yearlySaving: 10,
  },
];

/** "₦27,000". */
export const naira = (amount: number) => `₦${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;

/**
 * Paying a year up front takes the plan's `yearlySaving` off the platform fee
 * and extra logins only. Per-employee and transaction fees don't change.
 */
export const withYearlySaving = (amount: number, plan: Plan) => Math.round((amount * (100 - plan.yearlySaving)) / 100);

/** For the switch's "save up to" label. */
export const MAX_YEARLY_SAVING = Math.max(...PLANS.map((p) => p.yearlySaving));

/** A value that differs between annual and monthly billing (the page opens on annual). */
export type ByPeriod = { annual: string; monthly: string };

/** "1 to 20 staff". */
export const staffRange = (plan: Plan) => `${plan.minStaff} to ${plan.maxStaff} staff`;

/** The largest plan's staff limit; above it, "Talk to us". */
export const MAX_STAFF = Math.max(...PLANS.map((p) => p.maxStaff));

/** VAT on every price (prices are quoted without it). */
export const VAT_RATE = 0.075;

/** "7.5%". */
export const VAT_LABEL = `${VAT_RATE * 100}%`;

/**
 * The plan grid's rows under each plan's price. Platform fee, per-employee fee,
 * team size and the yearly saving are in each plan's header instead.
 */
export const PLAN_ROWS: readonly {
  label: string;
  sub?: string;
  value: (plan: Plan) => string | ByPeriod;
  /** Amounts get the larger, bolder type. */
  amount?: boolean;
}[] = [
  { label: "Team logins included", value: (p) => String(p.loginsIncluded), amount: true },
  {
    label: "Extra Login",
    sub: "per login / month",
    value: (p) => ({ annual: naira(withYearlySaving(p.extraLogin, p)), monthly: naira(p.extraLogin) }),
    amount: true,
  },
  { label: "Pay out", sub: "per transfer, including each salary", value: (p) => naira(p.transferOut), amount: true },
  {
    label: "Pay in",
    sub: "one flat fee per payment into your wallet, however it arrives",
    value: (p) => naira(p.paymentIn),
    amount: true,
  },
  {
    label: "PAYE remittance",
    value: (p) => (p.paye === "one-state" ? "1 state" : "All states and the FCT"),
  },
];

/** Rules that apply to every plan, shown once under the grid. */
export const EVERY_PLAN_RULES: readonly { title: string; text: string }[] = [
  {
    title: "Large transfers",
    text: `A single transfer above ₦10 million is charged 0.5%, capped at ${naira(45_000)}. This never applies to payroll or to pension and PAYE remittance.`,
  },
  {
    title: "Annual billing",
    text: "The yearly saving comes off the platform fee and extra logins. Per-employee and transaction fees stay the same.",
  },
  {
    title: "VAT",
    text: `All prices are in Nigerian Naira (₦) and exclusive of ${VAT_LABEL} VAT.`,
  },
];

/**
 * What every plan includes, beyond the grid. PAYE remittance differs by plan,
 * so it is a row in the grid instead of here. `href`: the feature page that
 * covers the item, linked from its card.
 */
export const INCLUDED: readonly { text: string; icon: LucideIcon; href?: string }[] = [
  { text: "Payroll in one approval, with payslips", icon: BadgeCheck, href: "/payroll" },
  { text: "Pension remittance included on every plan", icon: PiggyBank, href: "/statutory-compliance" },
  { text: "Vendor and bill payments from your business wallet", icon: ReceiptText, href: "/vendor-payments" },
  { text: "Expenses and staff claims", icon: Wallet, href: "/expense-management" },
  { text: "A dedicated account number to fund your wallet", icon: Building2 },
  { text: "Local support from our team in Nigeria", icon: Headset },
  { text: `${TRIAL_LABEL} on every plan`, icon: CalendarCheck },
  { text: "Your price is locked: the price you sign up at is the price you keep", icon: Lock },
];

/** Not live yet: keep this wording until they are. */
export const COMING_SOON = "NHF and NSITF remittance: coming in 2027";

/** A Growth business with 40 employees and 2 team logins (within the 8 included), billed monthly. */
export function workedExample() {
  const plan = PLANS.find((p) => p.name === "Growth")!;
  const employees = 40;
  const logins = 2;
  const people = employees * plan.perEmployee;
  const monthly = plan.platformFee + people;
  const transfers = employees * plan.transferOut;
  return {
    plan,
    employees,
    logins,
    people,
    monthly,
    transfers,
    total: monthly + transfers,
  };
}

export type Billing = "monthly" | "annual";

export type CostEstimate =
  | {
      kind: "plan";
      plan: Plan;
      billing: Billing;
      employees: number;
      /** Monthly platform fee: with the yearly saving applied when billed annually. */
      platformFee: number;
      /** Employees paid × the plan's per-employee fee. */
      perEmployeeTotal: number;
      subtotal: number;
      vat: number;
      /** Subtotal plus VAT. */
      total: number;
    }
  | { kind: "talk-to-us"; employees: number };

/** The plan that covers a team of this size, or null above MAX_STAFF. */
export function planForTeam(employees: number): Plan | null {
  return PLANS.find((p) => employees >= p.minStaff && employees <= p.maxStaff) ?? null;
}

/**
 * What a team pays per month, in Naira: the platform fee plus the
 * per-employee fee, then VAT. Annual billing is shown as its monthly
 * equivalent (the year is paid up front).
 *
 * Left out, because they depend on usage rather than team size: extra team
 * logins and per-transaction fees (pay out, pay in, large transfers).
 */
export function estimateMonthlyCost({ employees, billing }: { employees: number; billing: Billing }): CostEstimate {
  if (!Number.isInteger(employees) || employees < 1) {
    throw new RangeError("employees must be a whole number of at least 1");
  }
  const plan = planForTeam(employees);
  if (!plan) return { kind: "talk-to-us", employees };

  const platformFee = billing === "annual" ? withYearlySaving(plan.platformFee, plan) : plan.platformFee;
  const perEmployeeTotal = employees * plan.perEmployee;
  const subtotal = platformFee + perEmployeeTotal;
  const vat = Math.round(subtotal * VAT_RATE);
  return { kind: "plan", plan, billing, employees, platformFee, perEmployeeTotal, subtotal, vat, total: subtotal + vat };
}
