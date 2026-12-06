"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";

import { LIVE_REMITTANCES } from "@/content/capabilities";
import { BRAND_GREEN, BRAND_GREEN_DARK } from "@/lib/brand";


/* ── Brand tokens ─────────────────────────────────────────────────── */
const BONE       = "#F2EDE4";
const NEAR_BLACK = "#16160F";
const MUTED      = "#5f5c52"; // 5.7:1 on the bone background (WCAG AA)
const GREEN      = BRAND_GREEN;      // fills, active pill, headline emphasis
const GREEN_DARK = BRAND_GREEN_DARK; // small text and icons on bone or mint
const GREEN_MINT = "#DCEFE0";
const PILL_EDGE  = "#DEDAD4";

/* ── Personas ─────────────────────────────────────────────────────── */
const personas = [
  {
    pill:      "Founders",
    chipLabel: "Founders & business owners",
    headline:  "Payroll, without a finance team.",
    copy:      `Run payroll, remit ${LIVE_REMITTANCES}, and pay contractors without a dedicated finance function, so you can focus on growth.`,
    benefits:  [
      "Payroll in one approval, with payslips",
      `${LIVE_REMITTANCES} remitted and filed on every run`,
      "No compliance consultants or spreadsheets",
    ],
    src: "/img/payment.png",
    alt: "Brigadely Payroll screen listing pending salary payments by employee, with ₦240,000 due across 256 employees and 23 contractors",
  },
  {
    pill:      "CFOs",
    chipLabel: "CFOs & finance leads",
    headline:  "Every payment, accounted for.",
    copy:      "Own the full picture: every payment leaving the business, to staff, vendors and statutory bodies, recorded and auditable on one ledger.",
    benefits:  [
      "All outgoing payments on one ledger",
      "Payment status for every pay period",
      "Audit trail for every statutory filing",
    ],
    src: "/img/account.png",
    alt: "Brigadely Accounts screen: the business account's naira balance, net spend on contractors, employees and expenses, and payroll history by month",
  },
  
  {
    pill:      "Finance teams",
    chipLabel: "Finance & accounting teams",
    headline:  "Close your books faster.",
    copy:      "A full statutory deduction ledger and clean audit trails across every pay period, so month-end close is never a scramble.",
    benefits:  [
      "Deduction ledger exportable by pay period",
      `Remittance status for ${LIVE_REMITTANCES}`,
      "Audit-ready records for every filing",
    ],
    src: "/img/multi-image.png",
    alt: "Brigadely payments screen on a laptop and tablet, with the employee payment list ready to export to CSV",
  },
  {
    pill:      "Accountants",
    chipLabel: "Accountants & advisory firms",
    // Multi-client access is live (confirmed 2026-12-06). Per-client filing
    // calendars and deadline alerts aren't confirmed, so they aren't promised here.
    headline:  "Every client, one dashboard.",
    copy:      "Manage payroll and statutory remittance for multiple clients from one login. Every deduction, remittance and filing is recorded against each client, ready for your month-end review.",
    benefits:  [
      "All your clients from one login",
      `${LIVE_REMITTANCES} remitted and filed for each client`,
      "Remittance records ready to export per client",
    ],
    src: "/img/account.png",
    alt: "Brigadely Accounts screen with a client's account balance and monthly payroll history",
  },
];


/* ── Check icon ───────────────────────────────────────────────────── */
const Check = () => (
  <span
    className="inline-flex flex-shrink-0 items-center justify-center rounded-full mt-0.5"
    style={{ width: 20, height: 20, backgroundColor: GREEN_MINT }}
  >
    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
      <path d="M1 4l2.5 2.5L9 1"
            stroke={GREEN_DARK} strokeWidth="1.5"
            strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  </span>
);

/* ── Arrow button ─────────────────────────────────────────────────── */
const ArrowBtn = ({ onClick, label, children }) => (
  <button
    onClick={onClick}
    aria-label={label}
    className="flex items-center justify-center w-10 h-10 rounded-full transition-colors hover:bg-gray-50"
    style={{ border: `1px solid ${PILL_EDGE}`, backgroundColor: "white", color: NEAR_BLACK }}
  >
    {children}
  </button>
);

/* ── Component ────────────────────────────────────────────────────── */
const WhoItsFor = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const total      = personas.length;
  const p          = personas[active];
  const timerRef   = useRef(null);

  const startTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setActive((a) => (a + 1) % total);
    }, 4000);
  }, [total]);

  useEffect(() => {
    if (!paused) startTimer();
    else if (timerRef.current) clearInterval(timerRef.current);
    return () => clearInterval(timerRef.current);
  }, [paused, startTimer]);

  const pick = (i) => { setActive(i); startTimer(); };
  const prev = () => { setActive((a) => (a - 1 + total) % total); startTimer(); };
  const next = () => { setActive((a) => (a + 1) % total); startTimer(); };

  return (
    <section id="who" style={{ backgroundColor: BONE }} className="py-24 px-4">
      <div className="container mx-auto">

        {/* ── Section header ── */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div>
            <p
              className="font-sans text-[11px] font-bold tracking-[0.18em] uppercase mb-5"
              style={{ color: GREEN_DARK }}
            >
              Who it&apos;s for
            </p>
            <h2
              className="text-4xl md:text-5xl lg:text-4xl max-w-xl"
              style={{
                fontFamily: "var(--font-inter)",
                fontWeight: 900,
                lineHeight: 0.93,
                letterSpacing: "-0.025em",
                color: NEAR_BLACK,
              }}
            >
              Built for every operator{" "}
              <span style={{ color: GREEN }}>running a business.</span>
            </h2>
          </div>
        </div>

        {/* ── Pills + arrows ── */}
        <div className="flex items-center justify-between gap-4 mb-10 flex-wrap">
          <div className="flex items-center gap-2 flex-wrap">
            {personas.map((pa, i) => (
              <button
                key={i}
                onClick={() => pick(i)}
                className="px-4 py-2 rounded-full text-sm font-sans font-semibold transition-all duration-150 cursor-pointer"
                style={{
                  backgroundColor: i === active ? GREEN : "white",
                  color:           i === active ? "white"     : NEAR_BLACK,
                  border:          `1px solid ${i === active ? GREEN : PILL_EDGE}`,
                }}
              >
                {pa.pill}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <ArrowBtn onClick={prev} label="Previous persona">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M10 3L5 8l5 5"
                      stroke="currentColor" strokeWidth="1.5"
                      strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </ArrowBtn>
            <ArrowBtn onClick={next} label="Next persona">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M6 3l5 5-5 5"
                      stroke="currentColor" strokeWidth="1.5"
                      strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </ArrowBtn>
          </div>
        </div>

        {/* ── Two-column panel ── */}
        <div
          className="flex flex-col lg:flex-row gap-14 lg:gap-20 items-start"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >

          {/* Text block */}
          <div className="w-full lg:flex-1 order-1">
            {/* Persona chip */}
            <div
              className="inline-block px-3 py-1.5 rounded-full text-xs font-sans font-semibold mb-6"
              style={{ backgroundColor: GREEN_MINT, color: GREEN_DARK }}
            >
              {p.chipLabel}
            </div>

            <h3
              className="text-2xl md:text-3xl lg:text-4xl mb-5"
              style={{
                fontFamily: "var(--font-inter)",
                fontWeight: 900,
                lineHeight: 1.05,
                letterSpacing: "-0.02em",
                color: NEAR_BLACK,
              }}
            >
              {p.headline}
            </h3>

            <p className="font-sans text-base leading-relaxed mb-8" style={{ color: MUTED }}>
              {p.copy}
            </p>

            <ul className="space-y-4">
              {p.benefits.map((b, j) => (
                <li
                  key={j}
                  className="flex items-start gap-3 font-sans text-sm leading-relaxed"
                  style={{ color: NEAR_BLACK }}
                >
                  <Check/>
                  {b}
                </li>
              ))}
            </ul>
          </div>

          {/* Product screenshot */}
          <div className="w-full lg:w-auto order-2 flex justify-center lg:justify-end">
            <Image
              src={p.src}
              alt={p.alt}
              width={1200}
              height={900}
              quality={95}
              sizes="(max-width: 1024px) 100vw, 600px"
              className="rounded-2xl w-full max-w-md lg:max-w-xl h-auto"
            />
          </div>

        </div>

      </div>
    </section>
  );
};

export default WhoItsFor;
