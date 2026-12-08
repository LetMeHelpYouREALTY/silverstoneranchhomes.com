import Link from 'next/link'
import { MapPin, Navigation, Home, KeyRound, GraduationCap, Phone, Calendar, MessageCircle } from 'lucide-react'
import { CalendlyPopupLink } from '@/components/calendly/CalendlyPopupLink'
import { CONTACT_INFO } from '@/lib/contact-info'
import { HeadingVisual } from '@/components/HeadingVisual'
import { SectionHeading } from '@/components/SectionHeading'
import { headingMediaFromText } from '@/lib/media'

const telHref = `tel:${CONTACT_INFO.phone.tel}`

/**
 * Conversion band: Silverstone Ranch where + service paths + primary CTAs.
 */
export function ServicesLocationConversion() {
  return (
    <section
      className="border-y border-stone-300/80 bg-background px-4 py-16 sm:px-6 lg:px-8"
      aria-labelledby="services-location-heading"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center lg:flex lg:items-end lg:justify-between lg:gap-8 lg:text-left">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-brass">Silverstone Ranch focus</p>
            <h2
              id="services-location-heading"
              className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
            >
              Real estate help rooted in Silverstone Ranch only
            </h2>
            <HeadingVisual
              mediaId={headingMediaFromText('Real estate help rooted in Silverstone Ranch only')}
              heading="Real estate help rooted in Silverstone Ranch only"
              variant="section"
              className="mt-4"
            />
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-stone-700">
              Buying, selling, or relocating inside Silverstone Ranch means one point of contact for gate logistics,
              village comps, HOA packets, and golf-course disclosures—not metro-wide averages.{' '}
              <Link href="/silverstone-ranch" className="font-semibold text-ink underline decoration-brass/40 underline-offset-4">
                Silverstone Ranch community hub
              </Link>
              .
            </p>
          </div>
          <a
            href={telHref}
            className="mt-6 inline-flex shrink-0 items-center justify-center gap-2 bg-ink px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-sage lg:mt-0"
          >
            <Phone className="h-4 w-4" aria-hidden />
            Call {CONTACT_INFO.phone.display}
          </a>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div id="location" className="border border-stone-300/80 bg-white p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-ink text-white">
                <MapPin className="h-5 w-5" aria-hidden />
              </div>
              <div>
                <SectionHeading as="h3" showImage={false}>
                  Where we work
                </SectionHeading>
                <p className="mt-2 text-sm leading-relaxed text-stone-700">
                  <strong className="text-ink">Silverstone Ranch</strong> — multi-enclave master plan in{' '}
                  <strong>Centennial Hills</strong>, <strong>ZIP {CONTACT_INFO.address.postalCode}</strong>. This site
                  covers Silverstone villages only (guard-gated Palms and Silverlake plus non-gated enclaves), with
                  Centennial Hills used for geography and commute context—not as a second primary market.
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {[
                    { href: '/map', label: 'Interactive map', icon: Navigation },
                    { href: '/neighborhoods', label: 'Enclave directory' },
                    { href: '/silverstone-ranch', label: 'Community hub' },
                  ].map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="inline-flex items-center gap-1.5 border border-stone-300 bg-background px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-ink transition hover:border-ink"
                      >
                        {'icon' in item && item.icon ? <item.icon className="h-3.5 w-3.5" aria-hidden /> : null}
                        {item.label}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <CalendlyPopupLink className="inline-flex items-center gap-1.5 border border-stone-300 bg-background px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-ink transition hover:border-ink">
                      Office & directions
                    </CalendlyPopupLink>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div id="services" className="border border-stone-300/80 bg-white p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-ink text-white">
                <Home className="h-5 w-5" aria-hidden />
              </div>
              <div className="min-w-0 flex-1">
                <SectionHeading as="h3" showImage={false}>
                  What we help you do
                </SectionHeading>
                <ul className="mt-5 space-y-5">
                  <li className="flex gap-3">
                    <KeyRound className="mt-0.5 h-5 w-5 shrink-0 text-brass" aria-hidden />
                    <div>
                      <p className="font-semibold text-ink">Buy inside Silverstone Ranch</p>
                      <p className="text-sm text-stone-600">Gate-cleared tours, village comps, HOA and golf disclosures.</p>
                      <div className="mt-2 flex flex-wrap gap-3">
                        <Link href="/homes-for-sale" className="text-sm font-semibold text-ink underline underline-offset-4">
                          View homes for sale →
                        </Link>
                        <CalendlyPopupLink event="showing" className="text-sm font-semibold text-ink underline underline-offset-4">
                          Book a tour →
                        </CalendlyPopupLink>
                      </div>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <Home className="mt-0.5 h-5 w-5 shrink-0 text-brass" aria-hidden />
                    <div>
                      <p className="font-semibold text-ink">Sell with village-level pricing</p>
                      <p className="text-sm text-stone-600">Launch plans that respect enclave comps and HOA marketing rules.</p>
                      <div className="mt-2 flex flex-wrap gap-3">
                        <Link href="/home-valuation" className="text-sm font-semibold text-ink underline underline-offset-4">
                          Home valuation →
                        </Link>
                        <Link href="/sell-with-agent" className="text-sm font-semibold text-ink underline underline-offset-4">
                          Listing strategy →
                        </Link>
                      </div>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-brass" aria-hidden />
                    <div>
                      <p className="font-semibold text-ink">Schools & lifestyle fit</p>
                      <p className="text-sm text-stone-600">Zoning lookup, commute times, and Silverstone amenities.</p>
                      <div className="mt-2 flex flex-wrap gap-3">
                        <Link href="/schools" className="text-sm font-semibold text-ink underline underline-offset-4">
                          Schools guide →
                        </Link>
                        <Link href="/amenities" className="text-sm font-semibold text-ink underline underline-offset-4">
                          Amenities →
                        </Link>
                      </div>
                    </div>
                  </li>
                </ul>
                <div className="mt-8 flex flex-wrap gap-3 border-t border-stone-200 pt-6">
                  <CalendlyPopupLink className="inline-flex items-center justify-center gap-2 bg-ink px-5 py-2.5 text-sm font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-sage">
                    <MessageCircle className="h-4 w-4" aria-hidden />
                    Request community info
                  </CalendlyPopupLink>
                  <CalendlyPopupLink
                    event="showing"
                    className="inline-flex items-center justify-center gap-2 border border-ink px-5 py-2.5 text-sm font-semibold uppercase tracking-[0.12em] text-ink transition hover:bg-stone"
                  >
                    <Calendar className="h-4 w-4" aria-hidden />
                    Schedule a tour
                  </CalendlyPopupLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
