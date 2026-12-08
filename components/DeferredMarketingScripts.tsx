'use client'

import Script from 'next/script'
import { useEffect, useState } from 'react'
import { GA_MEASUREMENT_ID } from '@/lib/analytics'

const GOOGLE_TAG_ID = process.env.NEXT_PUBLIC_GOOGLE_TAG_ID
const FACEBOOK_PIXEL_ID = process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID

/**
 * Loads GA / Ads / Meta / FUB / ads-conversions only after first interaction
 * or a short idle timeout — cuts unused JS and TBT on initial PageSpeed runs.
 */
export function DeferredMarketingScripts() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (ready) return

    const enable = () => setReady(true)
    const events: Array<keyof WindowEventMap> = ['scroll', 'pointerdown', 'keydown', 'touchstart']

    for (const event of events) {
      window.addEventListener(event, enable, { once: true, passive: true })
    }

    const timeoutId = window.setTimeout(enable, 4000)
    const idleId =
      'requestIdleCallback' in window
        ? window.requestIdleCallback(enable, { timeout: 5000 })
        : undefined

    return () => {
      for (const event of events) {
        window.removeEventListener(event, enable)
      }
      window.clearTimeout(timeoutId)
      if (idleId !== undefined && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleId)
      }
    }
  }, [ready])

  if (!ready) return null

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} strategy="afterInteractive" />
      <Script id="ga-init-deferred" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}', { send_page_view: false });
          window.dispatchEvent(new Event('djd:gtag-ready'));
        `}
      </Script>

      {GOOGLE_TAG_ID ? (
        <>
          <Script
            id="google-ads-tag"
            src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_TAG_ID}`}
            strategy="afterInteractive"
          />
          <Script id="google-ads-config" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GOOGLE_TAG_ID}');
            `}
          </Script>
        </>
      ) : null}

      {FACEBOOK_PIXEL_ID ? (
        <Script id="facebook-pixel-deferred" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${FACEBOOK_PIXEL_ID}');
            fbq('track', 'PageView');
          `}
        </Script>
      ) : null}

      <Script src="/ads-conversions.js" strategy="afterInteractive" />

      <Script id="fub-widget-tracker-deferred" strategy="afterInteractive">{`
if(location.hostname.slice(-11)!==".vercel.app"&&location.hostname!=="localhost"){(function(w,i,d,g,e,t){w["WidgetTrackerObject"]=g;(w[g]=w[g]||function()
{(w[g].q=w[g].q||[]).push(arguments);}),(w[g].ds=1*new Date());(e="script"),
(t=d.createElement(e)),(e=d.getElementsByTagName(e)[0]);t.async=1;t.src=i;
e.parentNode.insertBefore(t,e);})
(window,"https://widgetbe.com/agent",document,"widgetTracker");
window.widgetTracker("create", "WT-XQHVYQWW");
window.widgetTracker("send", "pageview");}
      `}</Script>
    </>
  )
}
