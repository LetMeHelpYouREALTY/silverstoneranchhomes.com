'use client'

import { createElement, useEffect, useState } from 'react'
import { useInView } from 'react-intersection-observer'
import Script from 'next/script'
import { REALSCOUT_CONFIG } from '@/lib/realscout/config'

export function RealscoutOfficeListings() {
  useEffect(() => {
    if (typeof document !== 'undefined' && !document.getElementById('realscout-styles')) {
      const style = document.createElement('style')
      style.id = 'realscout-styles'
      style.textContent =
        'realscout-office-listings { --rs-listing-divider-color: #6b5d45; width: 100%; }'
      document.head.appendChild(style)
    }
  }, [])

  const [scriptLoaded, setScriptLoaded] = useState(false)
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
    rootMargin: '200px',
  })

  return (
    <section
      ref={ref}
      className="border-y border-stone-300/80 bg-ink px-4 py-14 sm:px-6 lg:px-8"
      aria-labelledby="realscout-office-heading"
    >
      {inView ? (
        <Script
          src="https://em.realscout.com/widgets/realscout-web-components.umd.js"
          type="module"
          strategy="lazyOnload"
          onLoad={() => setScriptLoaded(true)}
        />
      ) : null}
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-brass">
            Featured Silverstone Ranch inventory
          </p>
          <h2
            id="realscout-office-heading"
            className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            Explore current Silverstone Ranch listings
          </h2>
          <p className="mt-4 text-base leading-relaxed text-stone-300">
            Live MLS inventory curated for Silverstone Ranch. Filter, save favorites, and request tours with Dr. Jan
            Duffy.
          </p>
        </div>
        <div className="border border-stone-500/40 bg-[#f7f8f5] p-3 sm:p-4">
          {scriptLoaded ? (
            createElement('realscout-office-listings', {
              'agent-encoded-id': REALSCOUT_CONFIG.agentEncodedId,
              'sort-order': REALSCOUT_CONFIG.defaultFilters.sortOrder,
              'listing-status': REALSCOUT_CONFIG.defaultFilters.listingStatus,
              'property-types': REALSCOUT_CONFIG.defaultFilters.propertyTypes,
              'price-min': REALSCOUT_CONFIG.defaultFilters.priceMin,
              'price-max': REALSCOUT_CONFIG.defaultFilters.priceMax,
            })
          ) : (
            <div className="flex min-h-[360px] items-center justify-center">
              <p className="text-sm uppercase tracking-[0.16em] text-stone-600">Loading listings…</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
