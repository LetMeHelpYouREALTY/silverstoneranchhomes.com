import Link from 'next/link'
import { MapPin, Navigation, Home, KeyRound, GraduationCap, Phone, Calendar, MessageCircle } from 'lucide-react'
import { CONTACT_INFO } from '@/lib/contact-info'
import { HeadingVisual } from '@/components/HeadingVisual'
import { SectionHeading } from '@/components/SectionHeading'
import { headingMediaFromText } from '@/lib/media'

const telHref = `tel:${CONTACT_INFO.phone.tel}`

/**
 * Conversion-focused band: Silverstone Ranch “where” + service paths + primary CTAs.
 */
export function ServicesLocationConversion() {
  return (
    <section
      className="border-y border-blue-100 bg-gradient-to-b from-white to-slate-50 py-12 px-4 sm:px-6 lg:px-8"
      aria-labelledby="services-location-heading"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center lg:text-left lg:flex lg:items-end lg:justify-between lg:gap-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-700 mb-2">Silverstone Ranch focus</p>
            <h2 id="services-location-heading" className="text-2xl sm:text-3xl font-bold text-slate-900">
              Real estate help rooted in Silverstone Ranch only
            </h2>
            <HeadingVisual
              mediaId={headingMediaFromText('Real estate help rooted in Silverstone Ranch only')}
              heading="Real estate help rooted in Silverstone Ranch only"
              variant="section"
              className="mt-4"
            />
            <p className="mt-3 text-slate-700 max-w-3xl">
              Buying, selling, or relocating inside Silverstone Ranch means one point of contact for gate logistics,
              village comps, HOA packets, and golf-course disclosures—not metro-wide averages.{' '}
              <Link
                href="/silverstone-ranch"
                className="font-semibold text-blue-700 underline"
              >
                Silverstone Ranch community hub
              </Link>
              .
            </p>
          </div>
          <a
            href={telHref}
            className="mt-6 lg:mt-0 inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-blue-700 px-6 py-3 text-sm font-semibold text-white shadow hover:bg-blue-800 transition"
          >
            <Phone className="h-4 w-4" aria-hidden />
            Call {CONTACT_INFO.phone.display}
          </a>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div
            id="location"
            className="rounded-2xl border border-blue-200 bg-blue-50/60 p-6 shadow-sm"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-700 text-white">
                <MapPin className="h-5 w-5" aria-hidden />
              </div>
              <div>
                <SectionHeading as="h3">Where we work</SectionHeading>
                <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                  <strong className="text-slate-900">Silverstone Ranch</strong> — multi-enclave master plan in{' '}
                  <strong>Centennial Hills</strong>, <strong>ZIP {CONTACT_INFO.address.postalCode}</strong>. This site
                  covers Silverstone villages only (guard-gated Palms and Silverlake plus non-gated enclaves), with
                  Centennial Hills used for geography and commute context—not as a second primary market.
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  <li>
                    <Link
                      href="/map"
                      className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-white px-3 py-1.5 text-xs font-semibold text-blue-800 hover:bg-blue-50"
                    >
                      <Navigation className="h-3.5 w-3.5" aria-hidden />
                      Interactive map
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/neighborhoods"
                      className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-white px-3 py-1.5 text-xs font-semibold text-blue-800 hover:bg-blue-50"
                    >
                      Enclave directory
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/silverstone-ranch"
                      className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-white px-3 py-1.5 text-xs font-semibold text-blue-800 hover:bg-blue-50"
                    >
                      Community hub
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-white px-3 py-1.5 text-xs font-semibold text-blue-800 hover:bg-blue-50"
                    >
                      Office & directions
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div
            id="services"
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white">
                <Home className="h-5 w-5" aria-hidden />
              </div>
              <div className="min-w-0 flex-1">
                <SectionHeading as="h3">What we help you do</SectionHeading>
                <ul className="mt-4 space-y-4">
                  <li className="flex gap-3">
                    <KeyRound className="h-5 w-5 shrink-0 text-blue-700 mt-0.5" aria-hidden />
                    <div>
                      <p className="font-semibold text-slate-900">Buy inside Silverstone Ranch</p>
                      <p className="text-sm text-slate-600">Gate-cleared tours, village comps, HOA and golf disclosures.</p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        <Link href="/homes-for-sale" className="text-sm font-semibold text-blue-700 underline">
                          View homes for sale →
                        </Link>
                        <Link href="/book-tour" className="text-sm font-semibold text-blue-700 underline">
                          Book a tour →
                        </Link>
                      </div>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <Home className="h-5 w-5 shrink-0 text-blue-700 mt-0.5" aria-hidden />
                    <div>
                      <p className="font-semibold text-slate-900">Sell with village-level pricing</p>
                      <p className="text-sm text-slate-600">Launch plans that respect enclave comps and HOA marketing rules.</p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        <Link href="/home-valuation" className="text-sm font-semibold text-blue-700 underline">
                          Home valuation →
                        </Link>
                        <Link href="/sell-with-agent" className="text-sm font-semibold text-blue-700 underline">
                          Listing strategy →
                        </Link>
                      </div>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <GraduationCap className="h-5 w-5 shrink-0 text-blue-700 mt-0.5" aria-hidden />
                    <div>
                      <p className="font-semibold text-slate-900">Schools & lifestyle fit</p>
                      <p className="text-sm text-slate-600">Zoning lookup, commute times, and Silverstone amenities.</p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        <Link href="/schools" className="text-sm font-semibold text-blue-700 underline">
                          Schools guide →
                        </Link>
                        <Link href="/amenities" className="text-sm font-semibold text-blue-700 underline">
                          Amenities →
                        </Link>
                      </div>
                    </div>
                  </li>
                </ul>
                <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-100 pt-6">
                  <Link
                    href="/request-info"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 transition"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden />
                    Request community info
                  </Link>
                  <Link
                    href="/book-tour"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition"
                  >
                    <Calendar className="h-4 w-4" aria-hidden />
                    Schedule a tour
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
