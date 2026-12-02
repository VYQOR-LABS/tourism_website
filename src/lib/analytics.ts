export const GA_MEASUREMENT_ID = "G-HBJYYT03N5";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackAnalyticsEvent(name: string, parameters: Record<string, string> = {}) {
  if (typeof window === "undefined") return;
  window.gtag?.("event", name, parameters);
}
