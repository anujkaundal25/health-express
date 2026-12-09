"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

/** Sends phone_call_click / whatsapp_click / sms_click for every matching link on the site. */
export default function ContactTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      const params = { link_url: href };

      if (href.startsWith("tel:")) trackEvent("phone_call_click", params);
      else if (/wa\.me|whatsapp/i.test(href)) trackEvent("whatsapp_click", params);
      else if (href.startsWith("sms:")) trackEvent("sms_click", params);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
