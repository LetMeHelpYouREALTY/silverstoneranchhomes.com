import { CONTACT_INFO } from '@/lib/contact-info'
import { cn } from '@/lib/utils'

type GoogleMapEmbedProps = {
  query: string
  title: string
  className?: string
}

/**
 * Keyless Google Maps iframe.
 * Avoids Maps Embed API v1 + API-key referrer restrictions that reject www.silverstoneranchhomes.com.
 */
export function GoogleMapEmbed({ query, title, className }: GoogleMapEmbedProps) {
  const placeId = CONTACT_INFO.gbp.placeId
  const useOfficePin =
    query === CONTACT_INFO.address.display ||
    query === CONTACT_INFO.businessName ||
    query.includes('Deering Bay')

  const src = useOfficePin
    ? `https://www.google.com/maps?cid=${CONTACT_INFO.gbp.cid}&output=embed`
    : `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`

  return (
    <div className={cn(className)}>
      <div className="overflow-hidden border border-stone-300/80 bg-stone-100">
        <iframe
          title={title}
          width="100%"
          height="420"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          src={src}
        />
      </div>
      <p className="mt-3 text-sm text-stone-600">
        {CONTACT_INFO.businessName} · {CONTACT_INFO.address.display}
        {useOfficePin ? (
          <>
            {' · '}
            <a
              href={CONTACT_INFO.gbp.mapsUri}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-ink underline underline-offset-4"
            >
              Open in Google Maps
            </a>
            <span className="sr-only"> (place {placeId})</span>
          </>
        ) : null}
      </p>
    </div>
  )
}
