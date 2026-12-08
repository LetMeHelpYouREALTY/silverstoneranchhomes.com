'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'
import { CALENDLY_BADGE, calendlyUrlFor } from '@/lib/calendly'
import { waitForCalendly } from '@/lib/calendly-utils'

function whenBrowserIdle(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => undefined

  const idleWindow = window as Window & {
    requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number
    cancelIdleCallback?: (id: number) => void
  }

  if (typeof idleWindow.requestIdleCallback === 'function') {
    const id = idleWindow.requestIdleCallback(() => callback(), { timeout: 6000 })
    return () => idleWindow.cancelIdleCallback?.(id)
  }

  const id = window.setTimeout(callback, 2500)
  return () => window.clearTimeout(id)
}

export function CalendlyBadge() {
  const pathname = usePathname()

  // Defer badge boot until idle so Calendly CSS/JS stay off the critical path.
  useEffect(() => {
    let cancelled = false
    let destroyBadge: (() => void) | undefined

    const cancelIdle = whenBrowserIdle(() => {
      waitForCalendly()
        .then((Calendly) => {
          if (cancelled) return
          const widget = Calendly as typeof Calendly & { destroyBadgeWidget?: () => void }
          if (widget.destroyBadgeWidget) widget.destroyBadgeWidget()
          else document.querySelector('.calendly-badge-widget')?.remove()
          Calendly.initBadgeWidget({
            url: calendlyUrlFor(pathname, 'badge'),
            text: CALENDLY_BADGE.text,
            color: CALENDLY_BADGE.color,
            textColor: CALENDLY_BADGE.textColor,
            branding: CALENDLY_BADGE.branding,
          })
          destroyBadge = () => {
            if (widget.destroyBadgeWidget) widget.destroyBadgeWidget()
            else document.querySelector('.calendly-badge-widget')?.remove()
          }
        })
        .catch((error) => {
          console.error('Failed to initialize Calendly badge:', error)
        })
    })

    return () => {
      cancelled = true
      cancelIdle()
      destroyBadge?.()
    }
  }, [pathname])

  return null
}
