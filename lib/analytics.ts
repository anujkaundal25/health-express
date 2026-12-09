// GA4 helpers. The gtag stub is defined in app/layout.tsx before any event can fire.

export const GA_MEASUREMENT_ID = "G-HL92NE9D8K";
export const GTM_ID = "GTM-59V29DZ3";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.gtag?.("event", name, { page_path: window.location.pathname, ...params });
}
