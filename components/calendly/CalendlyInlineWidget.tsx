'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { CALENDLY_INLINE_HEIGHT, calendlyUrlFor } from '@/lib/calendly'
import { waitForCalendly } from '@/lib/calendly-utils'

type CalendlyInlineWidgetProps = {
  className?: string
  height?: number
}

export function CalendlyInlineWidget({
  className = '',
  height = CALENDLY_INLINE_HEIGHT,
}: CalendlyInlineWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const hostRef = useRef<HTMLDivElement>(null)
  const [shouldLoad, setShouldLoad] = useState(false)
  const url = calendlyUrlFor(usePathname() || '/', 'inline')

  useEffect(() => {
    const host = hostRef.current
    if (!host || shouldLoad) return

    if (typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true)
          observer.disconnect()
        }
      },
      { rootMargin: '200px 0px' }
    )
    observer.observe(host)
    return () => observer.disconnect()
  }, [shouldLoad])

  useEffect(() => {
    if (!shouldLoad) return
    const parentElement = containerRef.current
    if (!parentElement) return

    let cancelled = false

    waitForCalendly()
      .then((Calendly) => {
        if (cancelled) return
        parentElement.innerHTML = ''
        Calendly.initInlineWidget({
          url,
          parentElement,
        })
      })
      .catch((error) => {
        console.error('Failed to load Calendly inline widget:', error)
      })

    return () => {
      cancelled = true
    }
  }, [shouldLoad, url])

  return (
    <div ref={hostRef} className={className}>
      <div
        ref={containerRef}
        className="calendly-inline-widget w-full overflow-hidden rounded-lg border border-slate-200 bg-white"
        style={{ minWidth: 320, height }}
        data-url={url}
        aria-label="Schedule time with Dr. Jan Duffy"
      />
      {!shouldLoad ? (
        <p className="mt-3 text-sm text-gray-600">Calendar loads when this section is in view.</p>
      ) : (
        <p className="mt-3 text-sm text-gray-600">
          If the calendar does not appear,{' '}
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-blue-700 underline"
          >
            open the scheduling page
          </a>
          .
        </p>
      )}
    </div>
  )
}
