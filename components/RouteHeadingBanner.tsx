'use client'

import { usePathname } from 'next/navigation'
import { GbpCtaRow } from '@/components/GbpCtaRow'
import { HeadingVisual } from '@/components/HeadingVisual'
import { getRouteHero, getRouteSectionVisuals } from '@/lib/media'

/**
 * H1 photo plus H2/H3-matched supporting photos and GBP CTAs on every content route.
 */
export function RouteHeadingBanner() {
  const pathname = usePathname()
  if (!pathname || pathname === '/' || pathname === '/privacy' || pathname === '/terms') {
    return null
  }
  const hero = getRouteHero(pathname)
  if (!hero) return null
  const sections = getRouteSectionVisuals(pathname).slice(0, 3)

  return (
    <div className="border-b border-stone-300/80 bg-background">
      <div className="mx-auto max-w-7xl space-y-5 px-4 py-8 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brass">Silverstone Ranch · 89131</p>
        <HeadingVisual mediaId={hero.mediaId} heading={hero.heading} priority variant="hero" className="rounded-none" />
        <GbpCtaRow />
        {sections.length > 1 ? (
          <div className="grid gap-4 border-t border-stone-300/60 pt-5 sm:grid-cols-3">
            {sections.map((item) => (
              <HeadingVisual
                key={`${item.mediaId}-${item.heading}`}
                mediaId={item.mediaId}
                heading={item.heading}
                showCaption
                variant="supporting"
              />
            ))}
          </div>
        ) : null}
      </div>
    </div>
  )
}
