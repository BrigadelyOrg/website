import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * "Book a demo": goes to the /book-a-demo form, so every demo request comes
 * with an email address (Calendly is offered only after the form is sent).
 * Counted as a GA4 `cta_click` (data-track-cta).
 */
export default function DemoLink({ className, children = "Book a demo" }: { className?: string; children?: ReactNode }) {
  return (
    <Link
      href="/book-a-demo"
      data-track-cta="Book a demo"
      className={cn("inline-flex items-center justify-center text-center", className)}
    >
      {children}
    </Link>
  );
}
