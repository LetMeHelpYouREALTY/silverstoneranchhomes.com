'use client'

import dynamic from 'next/dynamic'
import { usePathname } from 'next/navigation'

const RealscoutOfficeListings = dynamic(
  () =>
    import('@/components/RealscoutOfficeListings').then((mod) => ({
      default: mod.RealscoutOfficeListings,
    })),
  { ssr: false }
)

const SKIP_PATHS = new Set(['/privacy', '/terms'])

type RealscoutOfficeListingsWrapperProps = {
  /** When true, render even on `/` (homepage places the widget under its own hero). */
  force?: boolean
}

/**
 * RealScout office listings — intended immediately under the page hero.
 * Layout mounts this after RouteHeadingBanner; homepage passes force after its hero.
 */
export function RealscoutOfficeListingsWrapper({ force = false }: RealscoutOfficeListingsWrapperProps) {
  const pathname = usePathname() || '/'

  if (SKIP_PATHS.has(pathname)) return null
  // Homepage hero lives in page.tsx; layout must not mount the widget above it.
  if (!force && pathname === '/') return null

  return <RealscoutOfficeListings />
}
