"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const googleTag = "G-0QPN1RF97X";
type AnalyticsWindow = Window & {
  gtag?: (...args: unknown[]) => void;
  dataLayer?: unknown[];
};

export function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    const browser = window as AnalyticsWindow;
    if (!browser.gtag) {
      browser.dataLayer = browser.dataLayer || [];
      browser.gtag = function () {
        browser.dataLayer?.push(arguments);
      };
      browser.gtag("js", new Date());
      browser.gtag("config", googleTag, { send_page_view: false });
    }
    browser.gtag("event", "page_view", {
      page_path: pathname,
      page_location: window.location.href,
      page_title: document.title,
    });
  }, [pathname]);

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${googleTag}`}
        strategy="afterInteractive"
      />
      <Script
        id="clarity"
        strategy="lazyOnload"
      >{`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments);};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","k9ajfs4kbb");`}</Script>
    </>
  );
}
