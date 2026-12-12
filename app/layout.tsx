import { Suspense } from 'react'
import type { Metadata } from 'next'
import { Cormorant_Garamond, Manrope } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { SeoJsonLd } from '@/components/SeoJsonLd'
import { DeferredMarketingScripts } from '@/components/DeferredMarketingScripts'
import { GoogleAnalytics } from '@/components/GoogleAnalytics'
import { RealscoutOfficeListingsWrapper } from '@/components/RealscoutOfficeListingsWrapper'
import { CalendlyBadge } from '@/components/calendly/CalendlyBadge'
import { CalendlySchedulingSection } from '@/components/calendly/CalendlySchedulingSection'
import { GbpLocalBar } from '@/components/GbpLocalBar'
import { RouteHeadingBanner } from '@/components/RouteHeadingBanner'
import { CONTACT_INFO } from '@/lib/contact-info'
import { absoluteMediaUrl } from '@/lib/media'
import {
  buildBrokerageSchema,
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
    'Silverstone Ranch homes in Las Vegas NV 89131—live listings, guard-gated enclaves, HOA counsel, and golf disclosures with Dr. Jan Duffy REALTOR®.',
  authors: [{ name: CONTACT_INFO.agentName }],
  keywords: [
    'Silverstone Ranch',
    'Silverstone Ranch Las Vegas',
    'Silverstone Ranch real estate',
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
    title: 'Silverstone Ranch Las Vegas Homes | Dr. Jan Duffy',
    description:
      'Find Silverstone Ranch homes in Las Vegas 89131—enclave matching, guard-gate tours, and village comps with Dr. Jan Duffy.',
    type: 'website',
    locale: 'en_US',
    siteName: CONTACT_INFO.businessName,
    url: CONTACT_INFO.website.url,
    images: [
      {
        url: absoluteMediaUrl('hero-guard-gated'),
        width: 1920,
        height: 1080,
        alt: 'Silverstone Ranch homes in Las Vegas NV 89131',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Silverstone Ranch Las Vegas Homes | Dr. Jan Duffy',
    description:
      'Silverstone Ranch real estate in Las Vegas 89131—listings, enclaves, HOA packets, and golf disclosures from Dr. Jan Duffy.',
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
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://assets.calendly.com" />
        <link rel="dns-prefetch" href="https://calendly.com" />
        <link rel="preconnect" href="https://imagedelivery.net" />
        <link rel="dns-prefetch" href="https://imagedelivery.net" />
        <SeoJsonLd
          id="global-schema"
          data={[
            buildBrokerageSchema(),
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
        {/* Calendly CSS/JS load on demand via lib/calendly-utils (badge, popup, or inline). */}
      </head>
      <body className="font-sans antialiased">
        <Suspense fallback={null}>
          <GoogleAnalytics />
        </Suspense>
        <Header />
        <GbpLocalBar />
        <RouteHeadingBanner />
        {/* Below route hero on all non-home content pages; homepage mounts its own under the hero. */}
        <RealscoutOfficeListingsWrapper />
        <main className="min-h-screen">{children}</main>
        <CalendlySchedulingSection />
        <CalendlyBadge />
        <Footer />
        <DeferredMarketingScripts />
        <Analytics />
      </body>
    </html>
  )
}
