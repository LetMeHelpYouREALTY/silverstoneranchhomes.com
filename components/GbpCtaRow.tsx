import { Phone, Navigation, Star } from 'lucide-react'
import { CONTACT_INFO } from '@/lib/contact-info'
import { cn } from '@/lib/utils'

type GbpCtaRowProps = {
  className?: string
}

export function GbpCtaRow({ className }: GbpCtaRowProps) {
  return (
    <div className={cn('flex flex-wrap gap-3', className)}>
      <a
        href={`tel:${CONTACT_INFO.phone.tel}`}
        className="inline-flex items-center justify-center gap-2 bg-ink px-5 py-2.5 text-sm font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-sage"
      >
        <Phone className="h-4 w-4" aria-hidden />
        Call {CONTACT_INFO.phone.display}
      </a>
      <a
        href={CONTACT_INFO.gbp.directionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 border border-ink px-5 py-2.5 text-sm font-semibold uppercase tracking-[0.12em] text-ink transition hover:bg-white"
      >
        <Navigation className="h-4 w-4" aria-hidden />
        Get directions
      </a>
      <a
        href={CONTACT_INFO.gbp.reviewsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 border border-stone-400 px-5 py-2.5 text-sm font-semibold uppercase tracking-[0.12em] text-stone-700 transition hover:border-ink hover:text-ink"
      >
        <Star className="h-4 w-4" aria-hidden />
        View Google Reviews
      </a>
    </div>
  )
}
