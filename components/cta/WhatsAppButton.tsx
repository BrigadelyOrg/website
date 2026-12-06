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
}: {
  /** Where the button is, for analytics (e.g. "article-end", "sticky-bar"). */
  placement: string;
  className?: string;
  label?: string;
}) {
  if (!WHATSAPP_GROUP_URL) return null;
  return (
    <a
      href={WHATSAPP_GROUP_URL}
      target="_blank"
      rel="noopener"
      onClick={() => track(EVENTS.whatsappClick, { placement })}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full border border-[#111111]/20 bg-white px-6 py-3.5 font-sans text-sm font-semibold text-[#111111] transition hover:border-[#111111]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
        className,
      )}
    >
      <FaWhatsapp aria-hidden="true" className="h-4 w-4 text-[#128C7E]" />
      {label}
    </a>
  );
}
