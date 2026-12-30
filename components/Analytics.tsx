"use client";
import Script from "next/script";
import { useEffect, useState } from "react";

/* The same Google Analytics and Google Ads tags the WordPress site uses. */
const GA = "G-C6GE1X20PN";
const ADS = "AW-17545315100";
const LIVE_HOSTS = ["niazhybridbattery.com", "www.niazhybridbattery.com"];

type Gtag = (...args: unknown[]) => void;
export function track(name: string, data: Record<string, string> = {}) {
  (window as unknown as { gtag?: Gtag }).gtag?.("event", name, data);
}

/** Loads only on the live domain, so local work and previews never pollute the reports. */
export default function Analytics() {
  const [live, setLive] = useState(false);
  useEffect(() => {
    setLive(LIVE_HOSTS.includes(location.hostname));
    const click = (e: MouseEvent) => {
      const href = (e.target as Element).closest?.("a[href]")?.getAttribute("href") ?? "";
      if (href.includes("wa.me")) track("whatsapp_click");
      else if (href.startsWith("tel:")) track("phone_click");
    };
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, []);
  if (!live) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA}`} strategy="afterInteractive" />
      <Script id="gtag" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA}');gtag('config','${ADS}');`}</Script>
    </>
  );
}
