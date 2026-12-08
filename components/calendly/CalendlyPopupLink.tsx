'use client'

import { usePathname } from 'next/navigation'
import type { MouseEvent, ReactNode } from 'react'
import { calendlyUrlFor, type CalendlyEventKey } from '@/lib/calendly'
import { waitForCalendly } from '@/lib/calendly-utils'

type CalendlyPopupLinkProps = {
  children?: ReactNode
  className?: string
  variant?: 'link' | 'button'
  /** Force a specific Calendly event instead of path-based intent. */
  event?: CalendlyEventKey
  /** Called after the click is handled (e.g. close mobile nav). */
  onAfterOpen?: () => void
}

export function CalendlyPopupLink({
  children = 'Schedule time with me',
  className = '',
  variant = 'link',
  event,
  onAfterOpen,
}: CalendlyPopupLinkProps) {
  const pathname = usePathname() || '/'
  const url = calendlyUrlFor(
    pathname,
    variant === 'button' ? 'popup-button' : 'popup-link',
    event,
  )

  const openPopup = async (e: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    e.preventDefault()
    onAfterOpen?.()
    try {
      const Calendly = await waitForCalendly()
      Calendly.initPopupWidget({ url })
    } catch (error) {
      console.error('Failed to open Calendly popup:', error)
      window.open(url, '_blank', 'noopener,noreferrer')
    }
  }

  if (variant === 'button') {
    return (
      <button type="button" onClick={openPopup} className={className}>
        {children}
      </button>
    )
  }

  return (
    <a href={url} onClick={openPopup} className={className}>
      {children}
    </a>
  )
}
