/**
 * Hyperlocal realtor services unique to Silverstone Ranch (89131).
 * These are community-specific workflows—not generic Las Vegas brokerage services.
 */
export type SilverstoneService = {
  slug: string
  title: string
  /** Direct AEO answer (40–80 words) under the H2/H3. */
  answer: string
  details: string[]
  href: string
  cta: string
  mediaId:
    | 'hero-guard-gated'
    | 'section-hoa-clubhouse'
    | 'hero-golf-fairway'
    | 'section-buyer-tour'
    | 'section-seller-staging'
    | 'hero-home-valuation'
    | 'section-neighborhood-street'
    | 'section-finance'
}

export const SILVERSTONE_HYPERLOCAL_SERVICES: SilverstoneService[] = [
  {
    slug: 'guard-gate-showing-desk',
    title: 'What is the Silverstone Ranch guard-gate showing desk?',
    answer:
      'Dr. Jan Duffy pre-clears guest lists with The Palms and Silverlake gatehouses, sequences multi-enclave tours so buyers are not stranded at the wrong gate, and carries printed HOA guest forms so showings start on time inside ZIP 89131.',
    details: [
      'Gate roster submissions for private and broker open houses',
      'Same-day re-entry coordination for second-look buyers',
      'Vendor and inspector escorts when HOA rules require accompanied access',
    ],
    href: '/book-tour',
    cta: 'Book a gated tour',
    mediaId: 'hero-guard-gated',
  },
  {
    slug: 'enclave-matching',
    title: 'How does enclave matching work inside Silverstone Ranch?',
    answer:
      'Silverstone Ranch is one master plan with distinct villages—guard-gated Palms and Silverlake versus non-gated Amberly, Greenfield, Pinehurst, and others. Matching maps budget, lot orientation, and HOA stack to the right village before the first offer.',
    details: [
      'Side-by-side dues and rental-rule comparisons by sub-association',
      'Lot-line and fairway-adjacent exposure notes for each enclave',
      'School-zoning verification by street address inside 89131',
    ],
    href: '/silverstone-ranch',
    cta: 'Compare enclaves',
    mediaId: 'section-neighborhood-street',
  },
  {
    slug: 'golf-disclosure-counsel',
    title: 'How are Silverstone Ranch golf course disclosures handled?',
    answer:
      'The former Silverstone Ranch golf course remains a material disclosure topic. Buyers and sellers get a plain-language status brief, recorded document checklist, and offer language that addresses landscaping, views, and city filings—not speculation.',
    details: [
      'Current auction / city filing snapshot with source links',
      'Seller disclosure packet review before listing launch',
      'Buyer contingency language for golf-adjacent parcels',
    ],
    href: '/golf-course-status',
    cta: 'Review golf status',
    mediaId: 'hero-golf-fairway',
  },
  {
    slug: 'hoa-arc-packet',
    title: 'What is included in the Silverstone HOA and ARC packet review?',
    answer:
      'Every Silverstone purchase should include time to approve master and sub-association resale packages. The review flags dues stacks, rental caps, parking rules, and Architectural Review Committee timelines before inspection contingencies expire.',
    details: [
      'Master HOA plus village sub-association dues reconciliation',
      'ARC turnaround expectations for exterior projects',
      'Reserve study and special-assessment red-flag scan',
    ],
    href: '/resources/las-vegas-hoa/silverstone-ranch',
    cta: 'Open HOA guide',
    mediaId: 'section-hoa-clubhouse',
  },
  {
    slug: '89131-relocation-virtual-tours',
    title: 'How do Silverstone Ranch relocation virtual tours work?',
    answer:
      'Out-of-state buyers get live FaceTime or Zoom walk-throughs sequenced by enclave, then a gated on-site day with pre-cleared access. The goal is fewer wasted flights and faster shortlists inside Centennial Hills ZIP 89131.',
    details: [
      'Live walk-throughs of active MLS interiors and yards',
      'Drive-through video of parks, trails, and gate approaches',
      'Follow-up private in-person itinerary when you land',
    ],
    href: '/video',
    cta: 'Schedule a virtual tour',
    mediaId: 'section-buyer-tour',
  },
  {
    slug: 'fairway-lot-pricing',
    title: 'How is pricing calibrated for Silverstone Ranch fairway and interior lots?',
    answer:
      'Comps are sliced by enclave, lot orientation, and golf-adjacent exposure—not a single 89131 median. Sellers receive a launch band tied to recent closed sales; buyers get an offer scorecard that prices disclosures into the number.',
    details: [
      'Enclave-level absorption and price-per-square-foot bands',
      'Adjustment notes for pool, single-story, and view lots',
      'Appraisal-gap and inspection strategy for gated inventory',
    ],
    href: '/home-valuation',
    cta: 'Request a valuation',
    mediaId: 'hero-home-valuation',
  },
  {
    slug: 'listing-launch-inside-the-gates',
    title: 'What does a Silverstone Ranch listing launch include?',
    answer:
      'Listing inside Silverstone means gate logistics, HOA marketing rules, and disclosure of golf-course status from day one. The launch plan covers staging, photography, broker preview access, and pricing that respects village comps.',
    details: [
      'Broker open house gate clearances',
      'Disclosure-first listing copy for golf-adjacent homes',
      'Staging partners familiar with desert Mediterranean exteriors',
    ],
    href: '/sell-with-agent',
    cta: 'Plan a listing launch',
    mediaId: 'section-seller-staging',
  },
  {
    slug: 'offer-to-close-hoa-ops',
    title: 'How does Silverstone offer-to-close coordination differ?',
    answer:
      'Closings stall when HOA packets, gate remotes, and ARC approvals lag. Transaction management tracks resale package deadlines, utility transfers, and key/fob handoff specific to Silverstone Ranch villages.',
    details: [
      'Resale package deadline calendar',
      'Gate remote / fob transfer checklist',
      'Preferred inspector and lender introductions for 89131',
    ],
    href: '/buy-with-agent',
    cta: 'Start buyer representation',
    mediaId: 'section-finance',
  },
]

export const SILVERSTONE_SERVICE_SCHEMA = SILVERSTONE_HYPERLOCAL_SERVICES.map((service) => ({
  name: service.title.replace(/\?$/, ''),
  description: service.answer,
  path: service.href,
}))
