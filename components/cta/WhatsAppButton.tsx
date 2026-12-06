"use client";

import { FaWhatsapp } from "react-icons/fa";

import { EVENTS } from "@/lib/analytics/events";
import { track } from "@/lib/analytics/track";
import { WHATSAPP_GROUP_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * "Join our WhatsApp group": opens Brigadely's WhatsApp group
 * (NEXT_PUBLIC_WHATSAPP_GROUP_URL). Renders nothing until the link is set.
 * Sends `whatsapp_click` with its placement.
 */
export default function WhatsAppButton({
  placement,
  className,
  label = "Join our WhatsApp group",
  variant = "button",
}: {
  /** Where the button is, for analytics (e.g. "article-end", "sticky-bar"). */
  placement: string;
  className?: string;
  label?: string;
  /** "link" is plain text, styled only by `className` (the footer). */
  variant?: "button" | "link";
}) {
  if (!WHATSAPP_GROUP_URL) return null;
  return (
    <a
      href={WHATSAPP_GROUP_URL}
      target="_blank"
      rel="noopener"
      onClick={() => track(EVENTS.whatsappClick, { placement })}
      className={cn(
        variant === "button" && "inline-flex items-center justify-center gap-2 rounded-lg border border-[#0A0A0A]/20 bg-white px-5 py-3 font-sans text-[15px] font-semibold text-[#0A0A0A] transition hover:border-[#0A0A0A]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
        className,
      )}
    >
      {variant === "button" && <FaWhatsapp aria-hidden="true" className="h-4 w-4 text-[#128C7E]" />}
      {label}
    </a>
  );
}
