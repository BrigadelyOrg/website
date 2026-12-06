import { EYEBROW } from "@/components/features/shared";
import { CategoryMark } from "@/components/pages/markers";
import { GLASS } from "@/components/pages/styles";
import type { Accent } from "@/content/categories";
import { cn } from "@/lib/utils";

import EmailCapture from "./EmailCapture";

/**
 * The employer dates shown beside the form, as the glossary states them
 * (PAYE, contributory pension, annual PAYE returns and ITF entries).
 */
const YEAR = 2027;
const DEADLINES: { date: string; what: string; accent: Accent; /** Day in January, to mark it on the month. */ january?: number }[] = [
  { date: "10 January", what: "PAYE for December, then the 10th of every month", accent: "josh", january: 10 },
  { date: "31 January", what: "Annual PAYE return for 2026", accent: "kim", january: 31 },
  { date: "1 April", what: "ITF for 2026", accent: "bud" },
];
const MARKS: Record<Accent, string> = { josh: "bg-josh text-ink", kim: "bg-kim text-white", bud: "bg-bud text-ink" };

/** January as weeks starting on Monday; null for the days outside it. */
function januaryDays(): (number | null)[] {
  const lead = (new Date(Date.UTC(YEAR, 0, 1)).getUTCDay() + 6) % 7;
  return [...Array<null>(lead).fill(null), ...Array.from({ length: 31 }, (_, i) => i + 1)];
}

/**
 * The calculators' email sign-up: the offer and a one-line form on the left,
 * and on the right the start of the calendar it sends, so people can see what
 * they are asking for. It has its own section under the calculator and is
 * always there, rather than appearing while someone types.
 */
export default function CalendarSignup({ tool }: { tool: string }) {
  return (
    <section aria-labelledby="calendar-heading" className="px-6 py-20 md:py-24">
      <div
        className="mx-auto grid max-w-7xl overflow-hidden rounded-2xl bg-gray-100 lg:grid-cols-[minmax(0,7fr)_minmax(0,6fr)]"
        style={{
          backgroundImage:
            "radial-gradient(38rem 26rem at 95% 0%, rgba(169,153,198,0.55), rgba(169,153,198,0) 72%), radial-gradient(26rem 20rem at 70% 110%, rgba(238,207,163,0.75), rgba(238,207,163,0) 72%)",
        }}
      >
        <div className="self-center p-6 sm:p-10 lg:py-16 lg:pl-16 lg:pr-8">
          <p className={cn(EYEBROW, "text-primary-dark")}>Free calendar</p>
          <h2 id="calendar-heading" className="mt-4 text-balance font-sans text-[2rem] font-bold leading-[1.2] text-ink md:text-[2.5rem] md:leading-[1.16]">
            Every {YEAR} employer deadline, in your inbox.
          </h2>
          <p className="mt-4 max-w-[48ch] font-sans text-lg leading-[1.55] text-gray-700">
            PAYE, pension and annual return dates for Nigerian employers, and an email when the tax rules change.
          </p>
          <EmailCapture variant="calculator-followup" placement={tool} tool={tool} bare className="mt-8 max-w-xl" />
        </div>

        <div className="flex items-center px-6 pb-8 sm:px-10 lg:py-12 lg:pl-0 lg:pr-16">
          <div className={cn(GLASS, "w-full p-2")}>
            <div className="rounded-lg border border-gray-200 bg-white p-5 font-sans text-ink sm:p-6">
              <p className="flex items-baseline justify-between">
                <span className="text-lg font-semibold">January</span>
                <span className="text-sm tabular-nums text-gray-600">{YEAR}</span>
              </p>
              {/* The month is a picture of the list below it. */}
              <div aria-hidden="true" className="mt-4 grid grid-cols-7 gap-y-1 text-center text-[13px] tabular-nums">
                {["M", "T", "W", "T", "F", "S", "S"].map((day, i) => (
                  <span key={i} className="pb-1 text-xs text-gray-600">
                    {day}
                  </span>
                ))}
                {januaryDays().map((day, i) => {
                  const deadline = DEADLINES.find((d) => d.january === day);
                  return (
                    <span key={i} className="grid h-8 place-items-center">
                      {day && <span className={cn("grid h-8 w-8 place-items-center rounded-lg", deadline ? `${MARKS[deadline.accent]} font-semibold` : "text-gray-600")}>{day}</span>}
                    </span>
                  );
                })}
              </div>
              <ul className="mt-4 divide-y divide-gray-100 border-t border-gray-200 text-sm">
                {DEADLINES.map((deadline) => (
                  <li key={deadline.date} className="flex items-start gap-3 py-2.5">
                    <CategoryMark accent={deadline.accent} className="mt-[5px]" />
                    <span className="w-[5.5rem] shrink-0 font-semibold">{deadline.date}</span>
                    <span className="text-gray-600">{deadline.what}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
