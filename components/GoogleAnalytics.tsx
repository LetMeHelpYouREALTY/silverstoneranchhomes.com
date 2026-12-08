'use client'

import { useEffect } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'
import { GA_MEASUREMENT_ID } from '@/lib/analytics'

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

export function GoogleAnalytics() {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  useEffect(() => {
    const query = searchParams?.toString()
    const pagePath = query ? `${pathname}?${query}` : pathname

    const sendPageView = () => {
      if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
        return false
      }
      window.gtag('config', GA_MEASUREMENT_ID, {
        page_path: pagePath,
      })
      return true
    }

    if (sendPageView()) return

    const onReady = () => {
      sendPageView()
    }
    window.addEventListener('djd:gtag-ready', onReady)

    const intervalId = window.setInterval(() => {
      if (sendPageView()) {
        window.clearInterval(intervalId)
      }
    }, 400)
    const timeoutId = window.setTimeout(() => window.clearInterval(intervalId), 20000)

    return () => {
      window.removeEventListener('djd:gtag-ready', onReady)
      window.clearInterval(intervalId)
      window.clearTimeout(timeoutId)
    }
  }, [pathname, searchParams])

  return null
}
