"use client";

import { DEMO_URL } from "@/lib/site";

const WIDGET_SCRIPT = "https://assets.calendly.com/assets/external/widget.js";
const WIDGET_STYLES = "https://assets.calendly.com/assets/external/widget.css";

/** Calendly's widget, loaded once and only when someone is about to book (not on every page view). */
let widget;
function loadWidget() {
  if (window.Calendly) return Promise.resolve();
  if (!widget) {
    widget = new Promise((resolve, reject) => {
      const styles = document.createElement("link");
      styles.rel = "stylesheet";
      styles.href = WIDGET_STYLES;
      document.head.appendChild(styles);

      const script = document.createElement("script");
      script.src = WIDGET_SCRIPT;
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => {
        widget = undefined; // let the next click try again
        reject(new Error("Calendly widget failed to load"));
      };
      document.head.appendChild(script);
    });
  }
  return widget;
}

/**
 * Opens the demo booking pop-up. The widget starts loading when the pointer
 * reaches the button (or it gets focus), so it is usually ready by the click.
 * If it can't load, the booking page opens in a new tab instead.
 *
 * @param {{ className?: string, style?: import("react").CSSProperties, children?: import("react").ReactNode }} props
 */
const CalendlyButton = ({ className, style, children = "Book a call" }) => {
  const preload = () => {
    loadWidget().catch(() => {});
  };
  const open = async (e) => {
    e.preventDefault();
    try {
      await loadWidget();
      window.Calendly.initPopupWidget({ url: DEMO_URL });
    } catch {
      window.open(DEMO_URL, "_blank", "noopener");
    }
  };

  return (
    // data-track-cta: counted as a GA4 `cta_click` whatever its text (see lib/analytics/cta.ts).
    <button
      type="button"
      onClick={open}
      onPointerEnter={preload}
      onFocus={preload}
      className={className}
      style={style}
      data-track-cta=""
    >
      {children}
    </button>
  );
};

export default CalendlyButton;
