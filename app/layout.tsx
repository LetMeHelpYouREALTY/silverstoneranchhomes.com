import { Suspense } from 'react'
import type { Metadata } from 'next'
import { Cormorant_Garamond, Manrope } from 'next/font/google'
import Script from 'next/script'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { SeoJsonLd } from '@/components/SeoJsonLd'
import { GoogleAnalytics } from '@/components/GoogleAnalytics'
import { RealscoutOfficeListingsWrapper } from '@/components/RealscoutOfficeListingsWrapper'
import { CalendlyBadge } from '@/components/calendly/CalendlyBadge'
import { CalendlySchedulingSection } from '@/components/calendly/CalendlySchedulingSection'
import { GbpLocalBar } from '@/components/GbpLocalBar'
import { RouteHeadingBanner } from '@/components/RouteHeadingBanner'
import { CONTACT_INFO } from '@/lib/contact-info'
import { buildPageTitle } from '@/lib/metadata'
import { absoluteMediaUrl } from '@/lib/media'
import { GA_MEASUREMENT_ID } from '@/lib/analytics'
import {
  buildBusinessEntitySchema,
  buildOrganizationSchema,
  buildPersonSchema,
  buildPlaceSchema,
  buildRealEstateAgentSchema,
  buildWebSiteSchema,
} from '@/lib/seo'
import './globals.css'

const displayFont = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
})

const sansFont = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(CONTACT_INFO.website.base),
  title: {
    default: CONTACT_INFO.businessName,
    template: `%s | ${CONTACT_INFO.businessName}`,
  },
  description:
    'Luxury Silverstone Ranch real estate in Las Vegas NV 89131—guard-gated enclaves, HOA counsel, golf disclosures, and hyperlocal representation from Dr. Jan Duffy.',
  authors: [{ name: CONTACT_INFO.agentName }],
  keywords: [
    'Silverstone Ranch',
    'Silverstone Ranch Las Vegas',
    'Silverstone Ranch homes for sale',
    'Silverstone Ranch REALTOR',
    'The Palms Silverstone Ranch',
    'Silverlake Silverstone Ranch',
    '89131 homes',
    'Dr. Jan Duffy',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: buildPageTitle('Luxury Homes in Silverstone Ranch'),
    description:
      'Buy or sell inside Silverstone Ranch—enclave matching, guard-gate tours, and disclosure-aware pricing with Dr. Jan Duffy.',
    type: 'website',
    locale: 'en_US',
    siteName: CONTACT_INFO.businessName,
    url: CONTACT_INFO.website.url,
    images: [
      {
        url: absoluteMediaUrl('hero-guard-gated'),
        width: 1920,
        height: 1080,
        alt: 'Guard-gated Silverstone Ranch home with desert landscaping in Northwest Las Vegas',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: buildPageTitle('Silverstone Ranch Luxury Real Estate'),
    description:
      'Hyperlocal Silverstone Ranch guidance—gated enclaves, HOA packets, and golf-course disclosures from Dr. Jan Duffy.',
    images: [absoluteMediaUrl('hero-guard-gated')],
    site: CONTACT_INFO.website.url,
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${displayFont.variable} ${sansFont.variable}`}>
      <head>
        {/* Preconnect to critical third-party origins - must be early in head */}
        <link rel="preconnect" href="https://em.realscout.com" />
        <link rel="dns-prefetch" href="https://em.realscout.com" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://assets.calendly.com" />
        <link rel="dns-prefetch" href="https://assets.calendly.com" />
        <link rel="preconnect" href="https://calendly.com" />
        <link rel="dns-prefetch" href="https://calendly.com" />
        <link rel="preconnect" href="https://imagedelivery.net" />
        <link rel="dns-prefetch" href="https://imagedelivery.net" />
        <link href="https://assets.calendly.com/assets/external/widget.css" rel="stylesheet" />
        <SeoJsonLd
          id="global-schema"
          data={[
            buildOrganizationSchema(),
            buildWebSiteSchema(),
            buildRealEstateAgentSchema(),
            buildPersonSchema(),
            buildBusinessEntitySchema(),
            buildPlaceSchema(),
          ]}
        />
        {process.env.NEXT_PUBLIC_GSC_VERIFICATION ? (
          <meta name="google-site-verification" content={process.env.NEXT_PUBLIC_GSC_VERIFICATION} />
        ) : null}
        {/* Defer Google Tag Manager to after page becomes interactive */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script
          id="ga-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_MEASUREMENT_ID}', { send_page_view: false });
            `,
          }}
        />
        {/* Realscout script and styles are now loaded dynamically by the component when in view */}
        <Script
          src="https://assets.calendly.com/assets/external/widget.js"
          strategy="lazyOnload"
        />
      </head>
      <body className="font-sans antialiased">
        <Suspense fallback={null}>
          <GoogleAnalytics />
        </Suspense>
                {/* Google Tag */}
        {process.env.NEXT_PUBLIC_GOOGLE_TAG_ID && (
          <>
            <Script
              id="google-tag"
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GOOGLE_TAG_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-tag-config" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GOOGLE_TAG_ID}');
              `}
            </Script>
          </>
        )}
{/* Facebook Pixel */}
        {process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID && (
          <Script id="facebook-pixel" strategy="afterInteractive">
            {`
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '${process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID}');
              fbq('track', 'PageView');
            `}
          </Script>
        )}
        <Header />
        <GbpLocalBar />
        <RouteHeadingBanner />
        <main className="min-h-screen">{children}</main>
        <RealscoutOfficeListingsWrapper />
        <CalendlySchedulingSection />
        <CalendlyBadge />
        <Footer />
        <Script src='/ads-conversions.js' strategy='afterInteractive' />
      
        {/* Follow Up Boss pixel (Widget Tracker) */}
        <Script id="fub-widget-tracker" strategy="afterInteractive">{`
if(location.hostname.slice(-11)!==".vercel.app"&&location.hostname!=="localhost"){(function(w,i,d,g,e,t){w["WidgetTrackerObject"]=g;(w[g]=w[g]||function()
{(w[g].q=w[g].q||[]).push(arguments);}),(w[g].ds=1*new Date());(e="script"),
(t=d.createElement(e)),(e=d.getElementsByTagName(e)[0]);t.async=1;t.src=i;
e.parentNode.insertBefore(t,e);})
(window,"https://widgetbe.com/agent",document,"widgetTracker");
window.widgetTracker("create", "WT-XQHVYQWW");
window.widgetTracker("send", "pageview");}
        `}</Script>
</body>
    </html>
  )
}

