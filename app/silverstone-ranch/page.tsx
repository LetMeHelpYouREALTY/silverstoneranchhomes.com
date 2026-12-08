import Link from 'next/link'
import type { Metadata } from 'next'
import { CONTACT_INFO } from '@/lib/contact-info'
import { seoAbsoluteTitle, withShareImage } from '@/lib/metadata'
import { SeoJsonLd } from '@/components/SeoJsonLd'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { SilverstoneListingCards } from '@/components/SilverstoneListingCards'
import { SectionHeading } from '@/components/SectionHeading'
import { buildFaqSchema, buildWebPageSchema } from '@/lib/seo'
import { HOA_FEES, MARKET_SNAPSHOT } from '@/lib/market-data'
import { CalendlyPopupLink } from '@/components/calendly/CalendlyPopupLink'
import {
  fetchHyperlocalListingCount,
  fetchSilverstoneListings,
  formatActiveListingStat,
} from '@/lib/realscout/fetch-listings'

const quickFacts = [
  { label: 'Location', value: `Centennial Hills, Northwest Las Vegas (ZIP ${MARKET_SNAPSHOT.zipCode})` },
  { label: 'Community Type', value: 'Master-planned enclave — The Palms is the only guard-gated village; 10 other enclaves gated or non-gated' },
  { label: 'Homes Built', value: '2003 – 2008 by Pulte Homes (~1,500+ homes)' },
  { label: `Price Range (${MARKET_SNAPSHOT.reportMonthShort})`, value: MARKET_SNAPSHOT.priceRange },
  { label: 'HOA Dues', value: `${HOA_FEES.displayRange} ($${HOA_FEES.masterMonthly} master + sub-association)` },
]

const deepDiveLinks = [
  {
    title: 'Lifestyle & Amenities',
    description:
      'Pool complexes, tennis and pickleball courts, clubhouse programming, and nearby Centennial Hills attractions.',
    href: '/amenities',
  },
  {
    title: 'Golf Course History & Status',
    description:
      'Full timeline of the course closure, the 2025 auction, ownership updates, and how dormant fairways affect valuations.',
    href: '/golf-course-status',
  },
  {
    title: 'Schools & Education',
    description:
      'CCSD orientation for Silverstone Ranch buyers—quick reference plus a link to the full area schools guide.',
    href: '/schools',
  },
  {
    title: 'Market Insights & Pricing',
    description:
      'Current pricing trends, days on market, and buyer demand across Silverstone’s villages.',
    href: '/market-insights',
  },
  {
    title: 'Environmental & Climate Outlook',
    description:
      'Heat projections, monsoon preparedness, and resilience upgrades for desert living.',
    href: '/environmental-risk',
  },
  {
    title: 'Buyer Strategy & Due Diligence',
    description:
      'Onboarding checklist, HOA document review, and negotiation playbook guided by Dr. Jan Duffy.',
    href: '/buyers-checklist',
  },
]

const neighborhoodLinks = [
  {
    name: 'The Palms',
    description: 'Guard-gated single-family homes with larger lots and custom landscaping.',
    href: '/neighborhoods/the-palms',
  },
  {
    name: 'Tuscany & The Cottages',
    description: 'Gated streets with front-yard maintenance, club access, and flexible floor plans.',
    href: '/neighborhoods/tuscany',
  },
  {
    name: 'Pinehurst Townhomes',
    description: 'Lock-and-leave residences bordering the former golf corridors.',
    href: '/neighborhoods/pinehurst',
  },
  {
    name: 'Silverlake',
    description: 'Gated single-family homes with estate lots and privacy-oriented landscaping.',
    href: '/neighborhoods/silverlake',
  },
  {
    name: 'Eastpoint',
    description: 'Non-gated village homes with master-plan amenities and a short drive to Centennial Hills services.',
    href: '/neighborhoods/eastpoint',
  },
  {
    name: 'Amberly',
    description: 'Gated enclave with controlled access and cohesive streetscapes in Centennial Hills.',
    href: '/neighborhoods/amberly',
  },
  {
    name: 'Windermere',
    description: 'Gated townhome enclave with lock-and-leave lifestyle (verify 2026 HOA dues).',
    href: '/neighborhoods/windermere',
  },
  {
    name: 'Greenfield',
    description: 'Non-gated village homes with approachable price points and park access.',
    href: '/neighborhoods/greenfield',
  },
  {
    name: 'Parkfield',
    description: 'Non-gated streets near the central community park and trail network.',
    href: '/neighborhoods/parkfield',
  },
  {
    name: 'Somerset',
    description: 'Non-gated village with lowest HOA tier ($200/mo) and value-focused living.',
    href: '/neighborhoods/somerset',
  },
  {
    name: 'Clairbrook',
    description: 'Non-gated enclave with master-plan park access and flexible floor plans.',
    href: '/neighborhoods/clairbrook',
  },
]

export const metadata: Metadata = {
  title: seoAbsoluteTitle('Silverstone Ranch Las Vegas | Community Guide 89131'),
  description:
    'Silverstone Ranch in Las Vegas NV 89131—eleven enclaves, HOA fees, amenities, golf course status, schools, and homes guidance from Dr. Jan Duffy REALTOR®.',
  alternates: {
    canonical: '/silverstone-ranch',
  },
  openGraph: withShareImage(
    {
      title: 'Silverstone Ranch Las Vegas | Community Guide 89131',
      description:
        'What is Silverstone Ranch in Las Vegas? Enclaves, HOA dues, amenities, golf status, and buyer guidance from Dr. Jan Duffy.',
      url: `${CONTACT_INFO.website.base}/silverstone-ranch`,
      type: 'website',
    },
    'Silverstone Ranch Las Vegas community guide',
  ),
}

const overviewFaqs = [
  {
    question: 'What is Silverstone Ranch in Las Vegas?',
    answer:
      'Silverstone Ranch is a master-planned community in Centennial Hills, Las Vegas ZIP 89131, with eleven enclaves (one guard-gated village at The Palms), a master HOA plus sub-associations, parks and trails, and a closed former golf course that still affects disclosures and pricing.',
  },
  {
    question: 'How many enclaves comprise Silverstone Ranch?',
    answer:
      'Silverstone Ranch has eleven enclaves: The Palms (only guard-gated), Silverlake, Pinehurst, Tuscany, Windermere, and Amberly (gated); plus Eastpoint, Greenfield, Parkfield, Somerset, and Clairbrook (non-gated). Each has unique HOA dues and floor plans.',
  },
  {
    question: 'What is the HOA fee range for Silverstone Ranch?',
    answer: `Master HOA is $${HOA_FEES.masterMonthly}/mo with sub-associations from $42–$128/mo, totaling $${HOA_FEES.nonGatedTotal}–$${HOA_FEES.pinehurstTotal}/mo. ${HOA_FEES.duesIncreaseNote}`,
  },
  {
    question: 'Are there current assessments related to the former golf course?',
    answer:
      'No active assessments as of June 2026. The course sold at auction May 2025 (~$2.8M). Fairway-adjacent lots may carry a 6–10% valuation discount—Dr. Jan Duffy tracks city filings quarterly.',
  },
  {
    question: 'Does Silverstone Ranch offer property management services on this site?',
    answer:
      'No. This site is for buying and selling Silverstone Ranch homes with Dr. Jan Duffy REALTOR®—not day-to-day property management. For HOA rules or rental registration questions during a purchase, schedule a consultation and she will point you to the correct association contacts.',
  },
]

export default async function SilverstoneRanchPage() {
  const [liveListings, liveCount] = await Promise.all([
    fetchSilverstoneListings({ hyperlocalOnly: true, limit: 6 }),
    fetchHyperlocalListingCount(),
  ])
  const activeListingStat = formatActiveListingStat(liveCount)
  const path = '/silverstone-ranch'
  const pageSchema = buildWebPageSchema({
    path,
    name: 'Silverstone Ranch Las Vegas — Community Guide',
    description:
      'Silverstone Ranch in Las Vegas 89131: enclaves, HOA structure, amenities, golf course status, schools, and market insights.',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Silverstone Ranch', path },
    ],
  })

  const faqSchema = buildFaqSchema(
    path,
    overviewFaqs.map((faq) => ({ question: faq.question, answer: faq.answer })),
  )

  const schemaData = [pageSchema, faqSchema].filter(Boolean)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white py-20 px-4 sm:px-6 lg:px-8">
      <SeoJsonLd id="silverstone-ranch" data={schemaData as Record<string, unknown>[]} />
      <main className="bg-white">
        <section className="bg-gradient-to-br from-blue-50 via-white to-slate-50 py-16 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl">
            <Breadcrumbs
              items={[
                { name: 'Home', path: '/' },
                { name: 'Silverstone Ranch' },
              ]}
            />
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-700 mb-3">
              Comprehensive Community Guide · Updated {MARKET_SNAPSHOT.reportMonth}
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-6 leading-tight">
              Silverstone Ranch Las Vegas — Community Guide
            </h1>
            <p className="speakable-answer text-lg text-slate-700 mb-6">
              Silverstone Ranch in Las Vegas (ZIP {MARKET_SNAPSHOT.zipCode}) is Centennial Hills&apos; signature
              master-planned community. This hub covers enclaves, HOA fees, golf course status, schools, amenities, and
              REALTOR® help from {CONTACT_INFO.agentName}.
            </p>
            <p className="text-lg text-slate-700 mb-6">
              Eleven enclaves span guard-gated luxury at{' '}
              <Link href="/neighborhoods/the-palms" className="font-semibold text-blue-700 hover:underline">
                The Palms
              </Link>{' '}
              to value-focused non-gated living in{' '}
              <Link href="/neighborhoods/somerset" className="font-semibold text-blue-700 hover:underline">
                Somerset
              </Link>
              ,{' '}
              <Link href="/neighborhoods/clairbrook" className="font-semibold text-blue-700 hover:underline">
                Clairbrook
              </Link>
              ,{' '}
              <Link href="/neighborhoods/greenfield" className="font-semibold text-blue-700 hover:underline">
                Greenfield
              </Link>
              ,{' '}
              <Link href="/neighborhoods/eastpoint" className="font-semibold text-blue-700 hover:underline">
                Eastpoint
              </Link>
              , and{' '}
              <Link href="/neighborhoods/parkfield" className="font-semibold text-blue-700 hover:underline">
                Parkfield
              </Link>
              . Gated alternatives include{' '}
              <Link href="/neighborhoods/silverlake" className="font-semibold text-blue-700 hover:underline">
                Silverlake
              </Link>
              ,{' '}
              <Link href="/neighborhoods/pinehurst" className="font-semibold text-blue-700 hover:underline">
                Pinehurst
              </Link>
              ,{' '}
              <Link href="/neighborhoods/tuscany" className="font-semibold text-blue-700 hover:underline">
                Tuscany
              </Link>
              ,{' '}
              <Link href="/neighborhoods/windermere" className="font-semibold text-blue-700 hover:underline">
                Windermere
              </Link>
              , and{' '}
              <Link href="/neighborhoods/amberly" className="font-semibold text-blue-700 hover:underline">
                Amberly
              </Link>
              .
            </p>
            <p className="text-lg text-slate-700 mb-6">
              Use the table of contents to jump to the sections that matter most or follow the narrative for a step-by-step
              deep dive. Each topic links to dedicated pages with expanded coverage so you can evaluate Silverstone Ranch
              with clarity and confidence.
            </p>
            <nav className="rounded-2xl border border-blue-100 bg-white shadow-sm p-6">
              <SectionHeading>Table of Contents</SectionHeading>
              <ol className="space-y-3 text-sm text-blue-700">
                <li>
                  <a href="#quick-facts" className="hover:underline">
                    Quick Facts & Location Snapshot
                  </a>
                </li>
                <li>
                  <a href="#lifestyle" className="hover:underline">
                    Lifestyle Pillars & Amenities Overview
                  </a>
                </li>
                <li>
                  <a href="#market" className="hover:underline">
                    Market Insights & Pricing Dynamics
                  </a>
                </li>
                <li>
                  <a href="#schools" className="hover:underline">
                    Schools & Education Pathways
                  </a>
                </li>
                <li>
                  <a href="#environment" className="hover:underline">
                    Environmental Planning & Risk Readiness
                  </a>
                </li>
                <li>
                  <a href="#live-listings" className="hover:underline">
                    Live MLS Listings (89131)
                  </a>
                </li>
                <li>
                  <a href="#neighborhoods" className="hover:underline">
                    Explore Silverstone Neighborhoods
                  </a>
                </li>
                <li>
                  <a href="#resources" className="hover:underline">
                    Deep Dive Resources & Next Steps
                  </a>
                </li>
              </ol>
            </nav>
          </div>
        </section>

        <section id="quick-facts" className="py-16 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-200">
          <div className="mx-auto max-w-5xl">
            <SectionHeading>Quick Facts & Location Snapshot</SectionHeading>
            <p className="text-slate-700 mb-6">
              Silverstone Ranch sits on the northern edge of Centennial Hills, framed by the Spring Mountains and Sheep
              Range. Residents enjoy fast access to the 215 Beltway, Floyd Lamb Park, and a growing slate of dining and
              retail options. Guard houses on Silverstone Ranch Drive maintain controlled access while landscaped parkways
              provide a resort-caliber arrival experience.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {quickFacts.map((fact) => (
                <div key={fact.label} className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
                  <p className="text-xs uppercase tracking-wide text-blue-600 font-semibold mb-1">{fact.label}</p>
                  <p className="text-sm text-slate-800 leading-relaxed">{fact.value}</p>
                </div>
              ))}
            </div>
            <SectionHeading as="h3">Getting Around</SectionHeading>
            <p className="text-slate-700 mb-4">
              The community anchors a walkable radius to grocery stores, coffee shops, Centennial Hills Hospital, and the
              690-acre Floyd Lamb Park. The 215 Beltway connects residents to the Las Vegas Strip in roughly 30 minutes and
              to Summerlin’s employment centers in under 20 minutes. Ride-share pickup zones are located outside the guard
              gates for smooth guest access.
            </p>
            <p className="text-slate-700">
              Inside the community, wide sidewalks, desert landscaping, and low-profile lighting create a pedestrian-friendly
              environment. Biking paths connect to nearby regional trails, offering fitness and leisure options without
              leaving the neighborhood footprint.
            </p>
          </div>
        </section>

        <section id="lifestyle" className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50 border-t border-slate-200">
          <div className="mx-auto max-w-5xl grid gap-10 lg:grid-cols-[1.1fr_0.9fr] items-start">
            <div>
              <SectionHeading>Lifestyle Pillars & Amenities Overview</SectionHeading>
              <p className="text-slate-700 mb-6">
                Life in Silverstone Ranch centers on curated amenities: staffed gate houses, resident-only parks, tennis and
                pickleball courts, and walking trails that wrap the former championship golf course. Seasonal programming
                ranges from outdoor movie nights to HOA-sponsored fitness classes. The desert climate is harnessed through
                mature landscaping and water-smart upgrades that keep common areas vibrant year-round.
              </p>
              <SectionHeading as="h3">HOA Services & Support</SectionHeading>
              <p className="text-slate-700 mb-4">
                CAMCO Management oversees the master association alongside several sub-associations. Services include access
                control, landscape maintenance of arterial streets, event coordination, and capital reserve planning. The
                HOA recently modernized digital portals for dues payment, architectural submissions, and guard gate visitor
                management—streamlining the homeowner experience.
              </p>
              <SectionHeading as="h3">Health & Wellness Nearby</SectionHeading>
              <p className="text-slate-700">
                Centennial Hills Hospital, VA clinics, and specialty medical practices operate within a five-mile radius.
                Residents also take advantage of the Centennial Hills YMCA, Vistas Park trail system, and private fitness
                studios sprinkled across the retail centers surrounding the community.
              </p>
            </div>
            <aside className="rounded-2xl border border-blue-100 bg-white shadow-lg p-6">
              <h3 className="text-2xl font-semibold text-slate-900 mb-4">Plan Your On-Site Tour</h3>
              <p className="text-sm text-slate-700 mb-4">
                Request a guided tour with Dr. Jan Duffy to preview amenities, review HOA documents, and understand future
                development around Silverstone Ranch. Tours include curated stops such as the neighborhood parks, clubhouse
                amenities, and upcoming commercial additions to the Centennial Hills corridor.
              </p>
              <div className="flex flex-col gap-3">
                <CalendlyPopupLink event="showing" className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-blue-700 transition">
                  Schedule a Community Tour
                </CalendlyPopupLink>
                <CalendlyPopupLink className="inline-flex items-center justify-center rounded-lg border border-blue-600 px-4 py-2 text-sm font-semibold text-blue-600 hover:bg-blue-50 transition">
                  Download the Amenity Map
                </CalendlyPopupLink>
              </div>
            </aside>
          </div>
        </section>

        <section id="market" className="py-16 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-200">
          <div className="mx-auto max-w-5xl">
            <SectionHeading>Market Insights & Pricing Dynamics</SectionHeading>
            <p className="text-slate-700 mb-6">
              For the {MARKET_SNAPSHOT.windowLabel} window, Silverstone Ranch&apos;s median sale price was{' '}
              {MARKET_SNAPSHOT.medianPrice} with a {MARKET_SNAPSHOT.daysOnMarket} median days on market. Supply was{' '}
              {MARKET_SNAPSHOT.monthsOfSupply}. {activeListingStat.detail}
            </p>
            <SectionHeading as="h3">{`Key Metrics (${MARKET_SNAPSHOT.reportMonth})`}</SectionHeading>
            <ul className="grid sm:grid-cols-2 gap-4 text-sm text-slate-700 mb-6">
              <li className="rounded-xl bg-slate-50/80 border border-slate-200 p-4">
                <span className="block text-xs uppercase tracking-wide text-blue-600 font-semibold mb-1">Median Sale Price</span>
                {MARKET_SNAPSHOT.medianPrice} · {MARKET_SNAPSHOT.medianPriceContext}.
              </li>
              <li className="rounded-xl bg-slate-50/80 border border-slate-200 p-4">
                <span className="block text-xs uppercase tracking-wide text-blue-600 font-semibold mb-1">Average Days on Market</span>
                {MARKET_SNAPSHOT.daysOnMarket} · {MARKET_SNAPSHOT.daysOnMarketChange}.
              </li>
              <li className="rounded-xl bg-slate-50/80 border border-slate-200 p-4">
                <span className="block text-xs uppercase tracking-wide text-blue-600 font-semibold mb-1">Months of Supply</span>
                {MARKET_SNAPSHOT.monthsOfSupply} · Median ask {MARKET_SNAPSHOT.medianAsk} on Sep 18, 2026.
              </li>
              <li className="rounded-xl bg-slate-50/80 border border-slate-200 p-4">
                <span className="block text-xs uppercase tracking-wide text-blue-600 font-semibold mb-1">Active MLS Listings</span>
                {activeListingStat.value} ·{' '}
                <Link href="/homes-for-sale" className="text-blue-600 font-semibold hover:underline">
                  View live Silverstone listings →
                </Link>
              </li>
            </ul>
            <p className="text-slate-700 mb-6">
              Dr. Jan Duffy maintains a proprietary market model that layers Silverstone-specific comps, golf course view
              adjustments, and environmental considerations. Buyers receive tailored price bands before touring; sellers get
              staging checklists, vendor introductions, and pricing scenarios for various listing windows.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/market-insights"
                className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-blue-700 transition"
              >
                View Detailed Market Report
              </Link>
              <Link
                href="/home-valuation"
                className="inline-flex items-center justify-center rounded-lg border border-blue-600 px-4 py-2 text-sm font-semibold text-blue-600 hover:bg-blue-50 transition"
              >
                Request Custom Valuation
              </Link>
            </div>
          </div>
        </section>

        <section id="live-listings" className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50 border-t border-slate-200">
          <div className="mx-auto max-w-5xl">
            <SectionHeading>Live MLS Listings in Silverstone Ranch</SectionHeading>
            <p className="text-slate-700 mb-8">
              {activeListingStat.detail} Browse{' '}
              <Link href="/homes-for-sale" className="font-semibold text-blue-700 hover:underline">
                all Silverstone Ranch homes for sale
              </Link>{' '}
              or tour enclaves like{' '}
              <Link href="/neighborhoods/somerset" className="text-blue-600 hover:underline">
                Somerset
              </Link>{' '}
              and{' '}
              <Link href="/neighborhoods/clairbrook" className="text-blue-600 hover:underline">
                Clairbrook
              </Link>{' '}
              with Dr. Jan Duffy.
            </p>
            <SilverstoneListingCards listings={liveListings} />
          </div>
        </section>

        <section id="schools" className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50 border-t border-slate-200">
          <div className="mx-auto max-w-5xl">
            <SectionHeading>Schools & Education Pathways</SectionHeading>
            <p className="text-slate-700 mb-6">
              CCSD campuses typically serving Silverstone Ranch streets include O’Roarke Elementary, Cadwallader Middle
              School, and Arbor View High School. Confirm the current assignment at ccsd.net/zoning—boundaries change.
              Nearby options include Somerset Academy Sky Pointe, Doral Academy Red Rock, The Meadows School, and Faith
              Lutheran.
            </p>
            <p className="text-slate-700 mb-6">
              Specialized charter options include Somerset Academy Sky Pointe and Doral Academy Red Rock, each within a
              short drive. Private education seekers often consider The Meadows School or Faith Lutheran, located roughly
              20 minutes away in Summerlin.
            </p>
            <div className="rounded-2xl border border-blue-100 bg-white shadow-sm p-6">
              <SectionHeading as="h3">Planning Your Education Strategy</SectionHeading>
              <ul className="space-y-3 text-sm text-slate-700">
                <li>Zoning can change yearly—verify attendance boundaries with CCSD’s zoning office at (702) 799-6430.</li>
                <li>Enrollment packets for charter and magnet programs often open in January; plan ahead to secure spots.</li>
                <li>Dr. Jan Duffy curates school tour itineraries and introduces relocation clients to resident networks.</li>
              </ul>
              <Link
                href="/schools"
                className="mt-4 inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                Explore the full school guide →
              </Link>
            </div>
          </div>
        </section>

        <section id="environment" className="py-16 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-200">
          <div className="mx-auto max-w-5xl">
            <SectionHeading>Environmental Planning & Risk Readiness</SectionHeading>
            <p className="text-slate-700 mb-6">
              Silverstone Ranch homeowners plan for desert climate realities—rising summer heat, monsoon bursts, and seasonal
              wind events. Recent resilience upgrades include high-SEER HVAC systems, smart thermostats, xeriscape yard
              conversions, and reinforced roofing materials. The community’s Architectural Review Committee has streamlined
              approvals for solar, shade structures, and drought-tolerant landscaping that align with the master aesthetic.
            </p>
            <p className="text-slate-700">
              Review the environmental risk guide to understand 30-year projections, mitigation checklists, and vendor
              partners recommended by Dr. Jan Duffy. Combining forward-looking planning with HOA compliance keeps operating
              costs predictable and safeguards property values.
            </p>
            <Link
              href="/environmental-risk"
              className="mt-6 inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              Read the environmental readiness playbook →
            </Link>
          </div>
        </section>

        <section id="neighborhoods" className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50 border-t border-slate-200">
          <div className="mx-auto max-w-5xl">
            <SectionHeading>Explore Silverstone Neighborhoods</SectionHeading>
            <p className="text-slate-700 mb-8">
              Silverstone Ranch is composed of eleven distinct enclaves across two tiers.{' '}
              <strong className="text-slate-900">Non-gated villages</strong> (
              <Link href="/neighborhoods/somerset" className="text-blue-600 hover:underline">
                Somerset
              </Link>
              ,{' '}
              <Link href="/neighborhoods/clairbrook" className="text-blue-600 hover:underline">
                Clairbrook
              </Link>
              ,{' '}
              <Link href="/neighborhoods/greenfield" className="text-blue-600 hover:underline">
                Greenfield
              </Link>
              ,{' '}
              <Link href="/neighborhoods/eastpoint" className="text-blue-600 hover:underline">
                Eastpoint
              </Link>
              ,{' '}
              <Link href="/neighborhoods/parkfield" className="text-blue-600 hover:underline">
                Parkfield
              </Link>
              ) share the lowest HOA at ${HOA_FEES.nonGatedTotal}/mo.{' '}
              <strong className="text-slate-900">Gated enclaves</strong> range from{' '}
              <Link href="/neighborhoods/the-palms" className="text-blue-600 hover:underline">
                The Palms
              </Link>{' '}
              (only guard-gated, ${HOA_FEES.thePalmsTotal}/mo) through{' '}
              <Link href="/neighborhoods/pinehurst" className="text-blue-600 hover:underline">
                Pinehurst
              </Link>{' '}
              (${HOA_FEES.pinehurstTotal}/mo townhomes). Tour multiple villages in one trip with Dr. Jan Duffy.
            </p>
            <div className="grid gap-6 lg:grid-cols-2">
              {neighborhoodLinks.map((neighborhood) => (
                <Link
                  key={neighborhood.href}
                  href={neighborhood.href}
                  className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <h3 className="text-xl font-semibold text-slate-900 group-hover:text-blue-700 transition mb-2">
                    {neighborhood.name}
                  </h3>
                  <p className="text-sm text-slate-700 mb-3">{neighborhood.description}</p>
                  <span className="text-sm font-semibold text-blue-600 group-hover:text-blue-700">View guide →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="resources" className="py-16 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-200">
          <div className="mx-auto max-w-5xl grid gap-12 lg:grid-cols-[1.2fr_0.8fr] items-start">
            <div>
              <SectionHeading>Deep Dive Resources & Next Steps</SectionHeading>
              <p className="text-slate-700 mb-6">
                Continue exploring Silverstone Ranch with handpicked guides curated for June 2026. Each resource provides
                keyword-rich, reader-friendly insights tailored for relocation clients, investors, and current residents
                evaluating their next move.
              </p>
              <div className="grid gap-4">
                {deepDiveLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group rounded-2xl border border-slate-200 bg-slate-50/80 p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <h3 className="text-lg font-semibold text-slate-900 group-hover:text-blue-700 transition mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-700 leading-relaxed">{item.description}</p>
                    <span className="mt-3 inline-flex items-center text-sm font-semibold text-blue-600 group-hover:text-blue-700">
                      Read more →
                    </span>
                  </Link>
                ))}
              </div>
            </div>
            <aside className="rounded-2xl border border-blue-100 bg-white shadow-lg p-6">
              <h3 className="text-2xl font-semibold text-slate-900 mb-4">Partner with Dr. Jan Duffy</h3>
              <p className="text-sm text-slate-700 mb-4">
                Receive customized Silverstone Ranch analyses, relocation checklists, lender introductions, and private
                showing coordination. Dr. Duffy’s concierge team navigates HOA compliance, disclosure packages, and contract
                negotiations so you can focus on selecting the right property.
              </p>
              <div className="flex flex-col gap-3">
                <CalendlyPopupLink className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-blue-700 transition">
                  Request Your Strategy Session
                </CalendlyPopupLink>
                <Link
                  href="/buyers-checklist"
                  className="inline-flex items-center justify-center rounded-lg border border-blue-600 px-4 py-2 text-sm font-semibold text-blue-600 hover:bg-blue-50 transition"
                >
                  Download the Buyer Checklist
                </Link>
                <CalendlyPopupLink event="showing" className="inline-flex items-center justify-center rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 transition">
                  Schedule a Community Tour
                </CalendlyPopupLink>
              </div>
            </aside>
          </div>
        </section>
      </main>
    </div>
  )
}
