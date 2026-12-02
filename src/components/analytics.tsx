"use client";

import Script from "next/script";
import { useEffect } from "react";
import { GA_MEASUREMENT_ID } from "@/lib/analytics";

export default function Analytics() {
  const measurementId = GA_MEASUREMENT_ID;

  useEffect(() => {
    if (!measurementId) return;

    const onClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target.closest("a") : null;
      if (!(target instanceof HTMLAnchorElement)) return;

      const href = target.href;
      if (href.startsWith("https://wa.me/") || href.includes("whatsapp.com")) {
        window.gtag?.("event", "whatsapp_click", { link_url: href });
      } else if (href.startsWith("tel:")) {
        window.gtag?.("event", "phone_click", { link_url: href });
      } else if (href.startsWith("mailto:")) {
        window.gtag?.("event", "email_click", { link_url: href });
      }
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [measurementId]);

  if (!measurementId) return null;

  return (
    <>
      <Script id="google-analytics-config" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments)} gtag('js', new Date()); gtag('config', '${measurementId}', { anonymize_ip: true });`}
      </Script>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
        strategy="afterInteractive"
      />
    </>
  );
}
