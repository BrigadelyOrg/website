"use client";

import { X } from "lucide-react";
import { useEffect, useState } from "react";

import EmailCapture from "./EmailCapture";

const SEEN_KEY = "brigadely_article_prompt_seen";

function alreadySeen(): boolean {
  try {
    return sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
}
function markSeen() {
  try {
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {
    // Private windows may block storage: the prompt can then show again next page, which is acceptable.
  }
}

/**
 * Buyer-intent articles, larger screens only: a small newsletter card that
 * slides in once per browser session, when the reader is 60% of the way down
 * or moves to leave the page. It never covers the article on phones, and
 * closes with its button or Escape.
 */
export default function ArticlePrompt() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (alreadySeen() || !window.matchMedia("(min-width: 1024px)").matches) return;
    const show = () => {
      if (alreadySeen()) return;
      markSeen();
      setOpen(true);
      cleanup();
    };
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable > 0 && window.scrollY / scrollable > 0.6) show();
    };
    const onLeave = (event: MouseEvent) => {
      if (event.clientY <= 0 && !event.relatedTarget) show();
    };
    const cleanup = () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseout", onLeave);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseout", onLeave);
    return cleanup;
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  if (!open) return null;
  return (
    <div
      role="region"
      aria-label="Subscribe to the monthly guide"
      className="fixed bottom-6 right-6 z-50 hidden w-[26rem] rounded-2xl border border-gray-200 bg-white p-6 shadow-[0_24px_64px_-24px_rgba(17,17,17,0.35)] lg:block"
    >
      <button
        type="button"
        onClick={() => setOpen(false)}
        aria-label="Close"
        className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full text-gray-500 hover:bg-gray-100 hover:text-[#0A0A0A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <X aria-hidden="true" className="h-4 w-4" />
      </button>
      <EmailCapture variant="newsletter" placement="article-prompt" />
    </div>
  );
}
