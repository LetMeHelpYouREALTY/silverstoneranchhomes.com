'use client'

import { usePathname } from 'next/navigation'
import { PAGES_WITH_INLINE_CALENDLY } from '@/lib/calendly'
import { CalendlyPopupLink } from './CalendlyPopupLink'

/**
 * Site-wide scheduling CTA. Popup-only so Calendly booking JS stays off first paint.
 */
export function CalendlySchedulingSection() {
  const pathname = usePathname() || '/'
  if (PAGES_WITH_INLINE_CALENDLY.includes(pathname)) {
    return null
  }

  return (
    <section className="border-t border-stone-300/80 bg-stone/40 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-brass">Book with Dr. Jan Duffy</p>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Schedule your Silverstone Ranch consultation
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-stone-700">
          Tours, valuations, listings, or relocation—pick a time when you are ready.
        </p>
        <div className="mt-8">
          <CalendlyPopupLink
            variant="button"
            className="inline-flex items-center justify-center bg-ink px-8 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-sage"
          >
            Schedule time with me
          </CalendlyPopupLink>
          <p className="mt-3 text-sm text-stone-600">Calendar loads on click—nothing heavy until then.</p>
        </div>
      </div>
    </section>
  )
}
