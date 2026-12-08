import type { Metadata } from 'next'
import Link from 'next/link'
import PhotoGallery from '@/components/PhotoGallery'
import AgentSummaryCard from '@/components/AgentSummaryCard'
import ScrollToTop from '@/components/ScrollToTop'
import { VirtualOpenHouseButton } from '@/components/VirtualOpenHouseButton'
import { RealscoutOfficeListingsWrapper } from '@/components/RealscoutOfficeListingsWrapper'
import { ServicesLocationConversion } from '@/components/ServicesLocationConversion'
import { SilverstoneServicesSection } from '@/components/SilverstoneServicesSection'
import { SilverstoneListingCards } from '@/components/SilverstoneListingCards'
import { AnswerFirstBlock } from '@/components/AnswerFirstBlock'
import { SeoJsonLd } from '@/components/SeoJsonLd'
import { HeadingVisual } from '@/components/HeadingVisual'
import { GbpCtaRow } from '@/components/GbpCtaRow'
import { SectionHeading } from '@/components/SectionHeading'
import {
  buildAction,
  buildFaqSchema,
  buildRealEstateAgentSchemaPatch,
  buildRealEstateListingItemList,
  buildServiceSchema,
  buildWebPageSchema,
} from '@/lib/seo'
import { CONTACT_INFO } from '@/lib/contact-info'
import { seoAbsoluteTitle, withShareImage } from '@/lib/metadata'
import { absoluteMediaUrl } from '@/lib/media'
import { HOMEPAGE_FAQS } from '@/lib/hyperlocal-faqs'
import { MARKET_SNAPSHOT } from '@/lib/market-data'
import { CalendlyPopupLink } from '@/components/calendly/CalendlyPopupLink'
import {
  fetchHyperlocalListingCount,
  fetchSilverstoneListings,
  formatActiveListingStat,
  listingsToSchemaEntries,
} from '@/lib/realscout/fetch-listings'

export const metadata: Metadata = {
  title: seoAbsoluteTitle('Silverstone Ranch Las Vegas Homes | Dr. Jan Duffy'),
  description:
    'Silverstone Ranch homes in Las Vegas NV 89131—live listings, guard-gated enclaves, HOA guidance, and golf disclosures with Dr. Jan Duffy REALTOR®. Call (702) 500-1530.',
  alternates: {
    canonical: '/',
  },
  openGraph: withShareImage(
    {
    title: 'Silverstone Ranch Las Vegas Homes | Dr. Jan Duffy',
    description:
      'Find Silverstone Ranch homes in Las Vegas 89131. Enclave matching, gate logistics, and village comps with Dr. Jan Duffy REALTOR®.',
    url: CONTACT_INFO.website.url,
    type: 'website',
    images: [
      {
        url: absoluteMediaUrl('hero-guard-gated'),
        width: 1920,
        height: 1080,
        alt: 'Silverstone Ranch homes in Las Vegas NV 89131',
      },
    ],
  },
    'Silverstone Ranch homes in Las Vegas, NV',
  ),
}

export default async function HomePage() {
  const [liveListings, liveCount] = await Promise.all([
    fetchSilverstoneListings({ hyperlocalOnly: true, limit: 6 }),
    fetchHyperlocalListingCount(),
  ])
  const activeListingStat = formatActiveListingStat(liveCount)

  const communityStats = [
    {
      label: `Median Price (${MARKET_SNAPSHOT.reportMonthShort})`,
      value: MARKET_SNAPSHOT.medianPriceShort,
      detail: `${MARKET_SNAPSHOT.medianPriceContext} for Silverstone Ranch (${MARKET_SNAPSHOT.windowLabel}).`,
    },
    {
      label: 'Average Days on Market',
      value: MARKET_SNAPSHOT.daysOnMarket,
      detail: 'Well-priced homes still attract offers; overpriced listings face longer absorption in 2026.',
    },
    {
      label: 'Active MLS Listings (89131)',
      value: activeListingStat.value,
      detail: activeListingStat.detail,
    },
  ]

  const path = '/'
  const pageSchema = buildWebPageSchema({
    path,
    name: 'Silverstone Ranch Las Vegas Homes | Dr. Jan Duffy',
    description:
      'Silverstone Ranch homes in Las Vegas NV 89131—live listings, guard-gated enclaves, village HOA counsel, and golf-course disclosures with Dr. Jan Duffy.',
  })

  const listingItemList =
    liveListings.length > 0
      ? buildRealEstateListingItemList({
          path: '/homes-for-sale',
          name: 'Silverstone Ranch Homes for Sale',
          listings: listingsToSchemaEntries(liveListings),
        })
      : null

  const services = [
    buildServiceSchema({
      name: 'Silverstone Ranch Guard-Gate Showing Desk',
      description:
        'Pre-cleared Palms and Silverlake gate access, multi-enclave tour sequencing, and HOA guest logistics for ZIP 89131 showings.',
      serviceType: ['BuyerRepresentation', 'TourBookingService'],
      actions: [
        buildAction({
          type: 'ScheduleAction',
          name: 'Schedule a Private Tour',
          target: `${CONTACT_INFO.website.base}/book-tour`,
        }),
      ],
    }),
    buildServiceSchema({
      name: 'Silverstone Ranch Enclave Matching & Pricing',
      description:
        'Village-level comps for fairway and interior lots, with disclosure-aware pricing for Silverstone Ranch sellers and buyers.',
      serviceType: ['SellerRepresentation', 'HomeValuationService'],
      actions: [
        buildAction({
          type: 'ReserveAction',
          name: 'Request Home Valuation',
          target: `${CONTACT_INFO.website.base}/home-valuation`,
        }),
      ],
    }),
    buildServiceSchema({
      name: 'Silverstone HOA, ARC & Golf Disclosure Counsel',
      description:
        'Master and sub-association packet review plus golf-course disclosure briefings unique to Silverstone Ranch contracts.',
      serviceType: ['RealEstateConsultation'],
      actions: [
        buildAction({
          type: 'ContactAction',
          name: 'Request Community Information',
          target: CONTACT_INFO.chat.url,
        }),
      ],
    }),
  ]

  const agentSchemaPatch = buildRealEstateAgentSchemaPatch({
    award: 'Berkshire Hathaway Circle – Las Vegas REALTORS® for closed volume (2024)',
  })

  const faqSchema = buildFaqSchema('/', HOMEPAGE_FAQS.map((f) => ({ question: f.question, answer: f.answer })), [
    '.speakable-answer',
  ])

  const schemaData = [pageSchema, agentSchemaPatch, faqSchema, listingItemList, ...services].filter(
    (s): s is NonNullable<typeof s> => s != null,
  ) as Record<string, unknown>[]

  return (
    <main className="bg-background">
      <SeoJsonLd id="home-schema" data={schemaData as Record<string, unknown>[]} />
      <section className="relative overflow-hidden border-b border-stone-300/70">
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(138,122,92,0.12),_transparent_55%),linear-gradient(180deg,#f7f8f5_0%,#eceeea_100%)]"
          aria-hidden
        />
        <div className="relative mx-auto grid max-w-6xl items-end gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:py-24">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-brass">
              Silverstone Ranch · Las Vegas NV 89131 · {MARKET_SNAPSHOT.reportMonth}
            </p>
            <h1 className="mb-6 font-display text-4xl font-semibold leading-[1.05] text-ink sm:text-5xl lg:text-6xl">
              Silverstone Ranch homes in Las Vegas, NV
            </h1>
            <p className="speakable-answer mb-8 max-w-2xl text-lg leading-relaxed text-stone-700">
              Looking for <strong className="font-semibold text-ink">Silverstone Ranch</strong> in Las Vegas? This site
              covers that community only—guard-gated Palms and Silverlake, non-gated villages, HOA stacks, and
              golf-course disclosures. {CONTACT_INFO.agentName} coordinates gate access, enclave matching, and pricing
              that reflects village comps—not metro averages.
            </p>
            <div className="grid gap-4 sm:grid-cols-3">
              {communityStats.map((item) => (
                <div key={item.label} className="border border-stone-300/80 bg-white/80 p-4 backdrop-blur-sm">
                  <p className="mb-1 text-xs font-semibold uppercase tracking-[0.16em] text-brass">{item.label}</p>
                  <p className="mb-1 font-display text-3xl font-semibold text-ink">{item.value}</p>
                  <p className="text-xs leading-relaxed text-stone-600">{item.detail}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <CalendlyPopupLink event="showing" className="inline-flex items-center justify-center bg-ink px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-sage">
                Schedule a private tour
              </CalendlyPopupLink>
              <Link
                href="/homes-for-sale"
                className="inline-flex items-center justify-center border border-ink px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-ink transition hover:bg-white"
              >
                {liveCount > 0 ? `View ${liveCount} live listing${liveCount === 1 ? '' : 's'}` : 'Browse homes for sale'}
              </Link>
              <Link
                href="/home-valuation"
                className="inline-flex items-center justify-center border border-stone-400 px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-stone-700 transition hover:border-ink hover:text-ink"
              >
                Request valuation
              </Link>
            </div>
            <GbpCtaRow className="mt-6" />
          </div>
          <div className="space-y-6">
            <HeadingVisual
              mediaId="hero-guard-gated"
              heading="Silverstone Ranch luxury homes with hyperlocal representation"
              priority
              className="rounded-none"
            />
            <div className="border border-stone-300/80 bg-white p-6">
              <SectionHeading showImage={false}>Why Silverstone Ranch buyers work with Dr. Jan Duffy</SectionHeading>
              <ul className="mt-4 space-y-3 text-sm text-stone-700">
                <li>
                  <span className="font-semibold text-ink">Gate logistics:</span> Palms and Silverlake showings start with
                  cleared guest lists—not curb waits.
                </li>
                <li>
                  <span className="font-semibold text-ink">Village comps:</span> Pricing and offers sliced by enclave, lot
                  orientation, and golf-adjacent exposure.
                </li>
                <li>
                  <span className="font-semibold text-ink">{MARKET_SNAPSHOT.reportMonth} data:</span> Launch bands from the{' '}
                  {MARKET_SNAPSHOT.windowLabel} window, then negotiation through appraisal.
                </li>
                <li>
                  <span className="font-semibold text-ink">Disclosure first:</span> HOA packets and golf-course status
                  reviewed before contingencies burn.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <RealscoutOfficeListingsWrapper force />

      <section className="border-b border-stone-300/70 bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <AnswerFirstBlock
            question="What makes Silverstone Ranch real estate different from the rest of Las Vegas?"
            answer="Silverstone Ranch is a multi-enclave master plan in ZIP 89131 with its own gate procedures, village HOA layers, and a closed golf course that still affects disclosures and pricing. Buyers and sellers need representation that sequences showings by enclave and prices homes against Silverstone comps—not a metro-wide average."
            points={[
              'Guard-gated villages (The Palms, Silverlake) vs non-gated enclaves',
              'Master HOA plus sub-association dues and ARC rules',
              'Golf-course status as a standing disclosure topic',
            ]}
            mediaId="hero-aerial-community"
          />
        </div>
      </section>

      <SilverstoneServicesSection />

      <ServicesLocationConversion />

      {liveListings.length > 0 ? (
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50 border-t border-slate-200">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <SectionHeading>Live Silverstone Ranch Listings</SectionHeading>
                <p className="mt-2 text-slate-700">
                  {liveCount} active home{liveCount === 1 ? '' : 's'} in Silverstone Ranch (ZIP 89131) from Dr. Jan
                  Duffy&apos;s RealScout MLS feed.
                </p>
              </div>
              <Link
                href="/homes-for-sale"
                className="inline-flex shrink-0 items-center justify-center rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                View all listings
              </Link>
            </div>
            <SilverstoneListingCards listings={liveListings} />
          </div>
        </section>
      ) : null}

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-200">
        <div className="mx-auto max-w-6xl space-y-10">
          <div>
            <SectionHeading>How Silverstone Ranch transactions stay on timeline</SectionHeading>
            <HeadingVisual
              mediaId="section-finance"
              heading="How Silverstone Ranch transactions stay on timeline"
              className="mb-6 rounded-none"
            />
            <p className="speakable-answer mb-6 leading-relaxed text-stone-700">
              Buying or selling inside Silverstone Ranch fails when gate access, HOA packets, or golf disclosures arrive late.
              Dr. Duffy keeps one point of contact from research through key handoff so village rules never surprise the escrow
              calendar.
            </p>
            <div className="grid gap-6 md:grid-cols-3">
              <div className="border border-stone-300/80 bg-stone-50/80 p-5">
                <h3 className="mb-2 font-display text-xl font-semibold text-ink">Enclave research</h3>
                <p className="text-sm leading-relaxed text-stone-700">
                  Weekly briefs compare pricing bands and absorption by Silverstone village—not a single 89131 average—before
                  the first showing or list price.
                </p>
              </div>
              <div className="border border-stone-300/80 bg-stone-50/80 p-5">
                <h3 className="mb-2 font-display text-xl font-semibold text-ink">Presentation inside the gates</h3>
                <p className="text-sm leading-relaxed text-stone-700">
                  Staging, photography, and listing copy that disclose golf-course context and highlight indoor-outdoor living
                  buyers expect in this master plan.
                </p>
              </div>
              <div className="border border-stone-300/80 bg-stone-50/80 p-5">
                <h3 className="mb-2 font-display text-xl font-semibold text-ink">HOA to closing</h3>
                <p className="text-sm leading-relaxed text-stone-700">
                  Resale package deadlines, gate remotes, appraisal responses, and ARC timelines tracked so signatures land on
                  schedule.
                </p>
              </div>
            </div>
          </div>

          <div>
            <SectionHeading>Lifestyle Pillars that Define Silverstone Ranch</SectionHeading>
            <HeadingVisual
              mediaId="hero-amenities-pool"
              heading="Lifestyle Pillars that Define Silverstone Ranch"
              className="mb-6"
            />
            <p className="text-slate-700 leading-relaxed mb-6">
              Silverstone balances resort-style amenities with the everyday essentials busy households expect. From education
              pathways to outdoor escapes and dining corridors, each pillar has been curated to support long-term residency
              and strong resale demand.
            </p>
            <div className="grid gap-6 md:grid-cols-3">
              <div className="border border-stone-300/80 bg-stone-50/80 p-5">
                <h3 className="mb-2 font-display text-xl font-semibold text-ink">School zoning for Silverstone Ranch addresses</h3>
                <p className="text-sm leading-relaxed text-stone-700">
                  Many Silverstone Ranch streets are currently assigned to {`O'Roarke Elementary`}, Cadwallader Middle, and
                  Arbor View High—confirm the live map at ccsd.net/zoning for the exact address before you write an offer.
                  Charter and private campuses within about a 20-minute drive include Somerset Academy, Doral Red Rock, and
                  Faith Lutheran. Nearby recreation and library programming is available at Centennial Hills facilities.
                </p>
              </div>
              <div className="border border-stone-300/80 bg-stone-50/80 p-5">
                <h3 className="mb-2 font-display text-xl font-semibold text-ink">Parks, trails, and recreation inside the ranch</h3>
                <HeadingVisual
                  mediaId="section-outdoor-trails"
                  heading="Parks, trails, and recreation inside the ranch"
                  className="mb-3 rounded-none"
                  showCaption={false}
                />
                <p className="text-sm leading-relaxed text-stone-700">
                  Silverstone Ranch amenities include walking loops, pickleball courts, splash pads, and picnic lawns. Floyd
                  Lamb Park lagoons and Mount Charleston trailheads are roughly a short drive from the community gates. HOA
                  calendars list seasonal concerts and outdoor events—confirm schedules in current HOA notices.
                </p>
              </div>
              <div className="border border-stone-300/80 bg-stone-50/80 p-5">
                <h3 className="mb-2 font-display text-xl font-semibold text-ink">Shopping and dining near ZIP 89131</h3>
                <HeadingVisual
                  mediaId="section-dining-plaza"
                  heading="Shopping and dining near ZIP 89131"
                  className="mb-3 rounded-none"
                  showCaption={false}
                />
                <p className="text-sm leading-relaxed text-stone-700">
                  Grocery and retail corridors around Centennial Hills include Whole Foods, Smith’s Marketplace, and Costco.
                  Nearby restaurants such as The Stove, Firefly Tapas, and Tenaya Creek Brewery sit within typical Northwest
                  Las Vegas drive times. Downtown Summerlin and Red Rock Canyon lodge dining are generally under 20 minutes
                  from Silverstone Ranch.
                </p>
              </div>
            </div>
          </div>

          <div>
            <SectionHeading>Neighborhood Spotlights</SectionHeading>
            <HeadingVisual
              mediaId="section-neighborhood-street"
              heading="Neighborhood Spotlights"
              className="mb-6"
            />
            <p className="text-slate-700 leading-relaxed mb-6">
              Silverstone is composed of distinct sub-associations, each offering unique architecture, HOA benefits, and lot
              orientation. Understanding these nuances helps match lifestyle priorities with the right street.
            </p>
            <div className="grid gap-6 lg:grid-cols-3">
              <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
                <h3 className="text-lg font-semibold text-blue-700 mb-2">
                  <Link href="/neighborhoods/the-palms" className="hover:underline">
                    The Palms
                  </Link>
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Guard-gated with estate lots, Mediterranean façades, and 24/7 manned entry—paired with Silverlake as
                  the community&apos;s gated pair.
                </p>
              </div>
              <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
                <h3 className="text-lg font-semibold text-blue-700 mb-2">
                  <Link href="/neighborhoods/tuscany" className="hover:underline">
                    Tuscany &amp; The Cottages
                  </Link>
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Gated streets with front-yard maintenance, clubhouse access, and flexible floor plans at $252/mo HOA.
                </p>
              </div>
              <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
                <h3 className="text-lg font-semibold text-blue-700 mb-2">
                  <Link href="/neighborhoods/pinehurst" className="hover:underline">
                    Pinehurst Townhomes
                  </Link>
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Lock-and-leave townhomes bordering the dormant fairway—highest HOA tier ($286/mo) with pool coverage.
                </p>
              </div>
              <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
                <h3 className="text-lg font-semibold text-blue-700 mb-2">
                  <Link href="/neighborhoods/silverlake" className="hover:underline">
                    Silverlake
                  </Link>
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Gated single-story homes on quarter-acre lots—compare with{' '}
                  <Link href="/neighborhoods/windermere" className="text-blue-700 underline">
                    Windermere
                  </Link>{' '}
                  townhomes for lock-and-leave options.
                </p>
              </div>
              <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
                <h3 className="text-lg font-semibold text-blue-700 mb-2">
                  <Link href="/neighborhoods/somerset" className="hover:underline">
                    Somerset
                  </Link>
                  {' · '}
                  <Link href="/neighborhoods/greenfield" className="hover:underline">
                    Greenfield
                  </Link>
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Non-gated villages at the lowest HOA tier ($200/mo). Also explore{' '}
                  <Link href="/neighborhoods/clairbrook" className="text-blue-700 underline">
                    Clairbrook
                  </Link>
                  ,{' '}
                  <Link href="/neighborhoods/eastpoint" className="text-blue-700 underline">
                    Eastpoint
                  </Link>
                  , and{' '}
                  <Link href="/neighborhoods/parkfield" className="text-blue-700 underline">
                    Parkfield
                  </Link>
                  .
                </p>
              </div>
              <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
                <h3 className="text-lg font-semibold text-blue-700 mb-2">
                  <Link href="/neighborhoods/amberly" className="hover:underline">
                    Amberly
                  </Link>
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Gated enclave with controlled access. Full community hub:{' '}
                  <Link href="/silverstone-ranch" className="text-blue-700 underline">
                    Silverstone Ranch Las Vegas community guide
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>

          <div>
            <SectionHeading>Relocation Intelligence</SectionHeading>
            <HeadingVisual
              mediaId="hero-aerial-community"
              heading="Relocation Intelligence"
              className="mb-6"
            />
            <p className="text-slate-700 leading-relaxed mb-4">
              Most relocation buyers arrive from California, Arizona, and Mountain West metros. Arrival allowances often fund
              appraisal gaps or temporary housing, so expect competitive offers in turnkey price bands. Dr. Duffy’s relocation
              kit includes guard gate procedures, DMV timelines, school registration links, and vetted vendor introductions to
              reduce stress.
            </p>
            <p className="text-slate-700 leading-relaxed">
              Remote work remains a priority. Silverstone’s fiber connectivity, clubhouse co-working lounges, and shaded
              courtyard seating support digital-first businesses. When you need downtown resources, the Centennial Hills
              Transit Center and express bus routes offer reliable alternatives to parking on the Strip.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-200">
        <div className="mx-auto max-w-6xl">
          <SectionHeading>Visualize Silverstone Ranch</SectionHeading>
          <p className="text-slate-700 mb-8">
            Tour Mediterranean façades, desert landscaping, and interior vignettes curated for relocation buyers. Each
            image highlights the balance of luxury and livability embedded in every Silverstone Ranch residence.
          </p>
          <PhotoGallery />
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50 border-t border-slate-200">
        <div className="mx-auto max-w-6xl grid gap-12 lg:grid-cols-[1.1fr_0.9fr] items-start">
          <div>
            <SectionHeading>Meet Your Silverstone Ranch Specialist</SectionHeading>
            <p className="text-slate-700 mb-6">
              Dr. Jan Duffy pairs doctoral-level research skills with concierge real estate service. From uncovering
              private inventory to aligning lending, inspections, and HOA documents, she ensures every Silverstone
              transaction closes with confidence.
            </p>
            <p className="text-slate-700 mb-6">
              Schedule a conversation to receive a tailored relocation kit, neighborhood comparisons, lender
              introductions, and an action plan that maximizes the next 30, 60, and 90 days of your home search.
            </p>
            <div className="flex flex-wrap gap-4">
              <CalendlyPopupLink className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-blue-700 transition">
                Request Your Relocation Kit
              </CalendlyPopupLink>
              <Link
                href="/buyers-checklist"
                className="inline-flex items-center justify-center rounded-lg border border-blue-600 px-4 py-2 text-sm font-semibold text-blue-600 hover:bg-blue-50 transition"
              >
                Review the Buyer Checklist
              </Link>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <AgentSummaryCard />
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-200">
        <div className="mx-auto max-w-6xl grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading>Buyer Strategy Playbook</SectionHeading>
            <HeadingVisual
              mediaId="section-buyer-tour"
              heading="Buyer Strategy Playbook"
              className="mb-6"
            />
            <p className="text-slate-700 leading-relaxed mb-6">
              Silverstone inventory moves quickly when homes are staged and priced correctly. Prepare dual financing options—
              conventional and jumbo—so you can pivot by sub-association. Pair offers with appraisal gap coverage, flexible
              closing timelines, and clear acknowledgement of the dormant golf course to stand out from relocation competition.
            </p>
            <ul className="space-y-3 text-sm text-slate-700 leading-relaxed">
              <li>Tour mid-week to access private showings and preview events hosted by Dr. Duffy’s relocation partners.</li>
              <li>Request HOA budgets, meeting minutes, and reserve studies before releasing contingencies.</li>
              <li>Budget 1–2% of purchase price for desert landscaping enhancements that sharpen fairway views.</li>
            </ul>
          </div>
          <div>
            <SectionHeading>Seller Success Framework</SectionHeading>
            <HeadingVisual
              mediaId="section-seller-staging"
              heading="Seller Success Framework"
              className="mb-6"
            />
            <p className="text-slate-700 leading-relaxed mb-6">
              Sellers achieve premium results when they pair transparency with presentation. Provide disclosure packets
              summarizing auction history, landscaping plans, and HOA statements. Stage outdoor living areas with cafe lighting
              and desert-friendly furnishings to help buyers visualize private retreats even with dormant fairways.
            </p>
            <ul className="space-y-3 text-sm text-slate-700 leading-relaxed">
              <li>Schedule pre-listing inspections (roof, HVAC, pool) to avoid renegotiations.</li>
              <li>Offer credits earmarked for landscaping or heat-mitigation upgrades instead of broad price cuts.</li>
              <li>Leverage twilight photography and video tours to showcase skyline and mountain backdrops.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50 border-t border-slate-200">
        <div className="mx-auto max-w-6xl space-y-8">
          <SectionHeading>What Residents Are Saying</SectionHeading>
          <div className="grid md:grid-cols-2 gap-6">
            <blockquote className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-sm text-slate-700 leading-relaxed italic">
                “We wanted space for entertaining without leaving Centennial Hills. Silverstone’s guard gate, trails, and HOA
                concierge made our transition seamless. Dr. Duffy handled everything—from lender introductions to the final
                walkthrough.”
              </p>
              <footer className="mt-3 text-xs font-semibold text-slate-900">— The Donovan Family, The Palms</footer>
            </blockquote>
            <blockquote className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-sm text-slate-700 leading-relaxed italic">
                “As surgeons with variable hours, we needed low-maintenance living and quick hospital access. Pinehurst
                townhomes delivered, and the fitness loop keeps us active between shifts.”
              </p>
              <footer className="mt-3 text-xs font-semibold text-slate-900">— Drs. Martinez & Chen, Pinehurst</footer>
            </blockquote>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-200">
        <div className="mx-auto max-w-6xl space-y-6">
          <SectionHeading>Home Finance & Logistics Snapshot</SectionHeading>
          <p className="text-slate-700 leading-relaxed">
            Every Silverstone transaction requires a blend of financial readiness and lifestyle planning. Dr. Duffy’s lending
            partners pre-underwrite loans within 48 hours, outline appraisal gap strategies, and model payment scenarios based on
            HOA dues and insurance updates. Her concierge also connects you with moving companies, pet transport, and school
            registration teams so your relocation keeps momentum.
          </p>
          <div className="grid md:grid-cols-3 gap-6 text-sm text-slate-700 leading-relaxed">
            <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
              <h3 className="text-lg font-semibold text-blue-700 mb-2">Financing Essentials</h3>
              <p>Dual pre-approvals (conventional + jumbo), appraisal gap reserves, and buydown credits engineered to win in
                multiple-offer scenarios.</p>
            </div>
            <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
              <h3 className="text-lg font-semibold text-blue-700 mb-2">Insurance & Risk</h3>
              <p>Heat, wind, and flood mitigation recommendations lower premiums. Ask for the environmental risk guide tailored to
                Silverstone’s microclimate.</p>
            </div>
            <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
              <h3 className="text-lg font-semibold text-blue-700 mb-2">Move-In Logistics</h3>
              <p>Guard gate registration, utility transfer schedules, HOA orientation, and vendor introductions handled by Dr.
                Duffy’s concierge team.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-200">
        <div className="mx-auto max-w-6xl space-y-6">
          <SectionHeading>Frequently Asked Questions</SectionHeading>
          <p className="text-sm text-slate-600 mb-2">
            Typical Google Business Profile questions for {CONTACT_INFO.businessName} at {CONTACT_INFO.address.display}.
          </p>
          <div className="space-y-4">
            {HOMEPAGE_FAQS.map((faq) => (
              <details key={faq.question} className="rounded-lg border border-slate-200 bg-slate-50/80 p-4">
                <summary className="cursor-pointer text-base font-semibold text-slate-900">{faq.question}</summary>
                <p className="speakable-answer mt-3 text-sm text-slate-700 leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50 border-t border-slate-200">
        <div className="mx-auto max-w-6xl space-y-8">
          <SectionHeading>Market Data Deep Dive</SectionHeading>
          <p className="text-slate-700 leading-relaxed">
            The {MARKET_SNAPSHOT.reportMonth} report covers {MARKET_SNAPSHOT.closings12Month} Silverstone Ranch closings in
            the {MARKET_SNAPSHOT.windowLabel} window: median sale price {MARKET_SNAPSHOT.medianPrice}, average sale{' '}
            {MARKET_SNAPSHOT.averageSold}, and {MARKET_SNAPSHOT.pricePerSqFt} per square foot. Median days on market were{' '}
            {MARKET_SNAPSHOT.daysOnMarket}. On September 18, 2026, {MARKET_SNAPSHOT.activeListings} homes were active at a{' '}
            {MARKET_SNAPSHOT.medianAsk} median ask, equal to {MARKET_SNAPSHOT.monthsOfSupply} of supply. The sold median sits
            below that ask, so pricing against closed comps matters more than matching the current list price.
          </p>
          <div className="grid md:grid-cols-3 gap-6 text-sm text-slate-700 leading-relaxed">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Metro Context</h3>
              <p>
                Southern Nevada’s existing single-family median was {MARKET_SNAPSHOT.southernNevadaSfrMedian} in August 2026
                ({MARKET_SNAPSHOT.southernNevadaSfrMedianNote}). Silverstone’s 12-month sold median was{' '}
                {MARKET_SNAPSHOT.medianPrice}.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Closing Range</h3>
              <p>
                The same 12-month window recorded a {MARKET_SNAPSHOT.topSale} top sale and {MARKET_SNAPSHOT.q3ClosingsToDate}{' '}
                closings from July 1 through September 18, 2026. Ask for enclave comps before you underwrite a rental.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Seasonal Outlook</h3>
              <p>
                Fall 2026 supply is {MARKET_SNAPSHOT.monthsOfSupply}. Across staffed-gate communities, January and February 2026
                were the busiest months of the prior year. Silverstone’s own month-by-month counts are not in that report.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-200">
        <div className="mx-auto max-w-6xl space-y-6">
          <SectionHeading>45-Day Relocation Timeline</SectionHeading>
          <ol className="space-y-3 text-sm text-slate-700 leading-relaxed list-decimal list-inside bg-slate-50/80 border border-slate-200 rounded-2xl p-6 shadow-sm">
            <li>Week 1: Strategy session with Dr. Duffy, lender pre-approval, guard gate orientation, and HOA document review.</li>
            <li>Week 2: Private tours, neighborhood comparisons, and collection of disclosure packets for shortlisted homes.</li>
            <li>Week 3: Offer submission, inspections, appraisal scheduling, and negotiation of landscaping/heat mitigation credits.</li>
            <li>Week 4: Finalize underwriting, confirm insurance riders, and coordinate movers plus concierge services.</li>
            <li>Week 5+: Complete final walkthrough, transfer utilities, attend community welcome events, and integrate with Silverstone social groups.</li>
          </ol>
        </div>
      </section>

      <VirtualOpenHouseButton />
      <ScrollToTop />
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-200">
        <div className="mx-auto max-w-6xl space-y-6">
          <SectionHeading>Silverstone Snapshot & Next Steps</SectionHeading>
          <p className="text-slate-700 leading-relaxed">
            Use this site as your command center. Explore deep dives on HOA fees, environmental risk, buyer checklists, and golf
            course disclosures, then connect with Dr. Duffy to align your goals with the {MARKET_SNAPSHOT.reportMonth} market. Whether you&apos;re
            comparing sub-associations, pricing an upcoming sale, or designing a relocation roadmap, the Silverstone team is ready
            to support every milestone.
          </p>
        </div>
      </section>
    </main>
  )
}
