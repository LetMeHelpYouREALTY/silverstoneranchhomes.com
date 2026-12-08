import Link from 'next/link'
import { SectionHeading } from '@/components/SectionHeading'
import { HeadingVisual } from '@/components/HeadingVisual'
import { SILVERSTONE_HYPERLOCAL_SERVICES } from '@/lib/silverstone-services'

type SilverstoneServicesSectionProps = {
  limit?: number
  heading?: string
  intro?: string
}

export function SilverstoneServicesSection({
  limit,
  heading = 'Realtor services unique to Silverstone Ranch',
  intro = 'Generic Las Vegas brokerage workflows miss gate logistics, village HOA stacks, and golf-course disclosures. These services exist only because Silverstone Ranch is a multi-enclave master plan in ZIP 89131.',
}: SilverstoneServicesSectionProps) {
  const services = typeof limit === 'number'
    ? SILVERSTONE_HYPERLOCAL_SERVICES.slice(0, limit)
    : SILVERSTONE_HYPERLOCAL_SERVICES

  return (
    <section className="border-t border-stone-300/60 bg-stone-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-10">
        <div className="max-w-3xl">
          <SectionHeading mediaId="section-buyer-tour">{heading}</SectionHeading>
          <p className="mt-4 text-lg leading-relaxed text-stone-700">{intro}</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {services.map((service) => (
            <article
              key={service.slug}
              id={service.slug}
              className="overflow-hidden border border-stone-300/70 bg-white"
            >
              <HeadingVisual
                mediaId={service.mediaId}
                heading={service.title}
                variant="section"
                className="rounded-none border-0 border-b border-stone-200"
              />
              <div className="space-y-4 p-6">
                <h3 className="font-display text-2xl font-semibold leading-snug text-ink">
                  {service.title}
                </h3>
                <p className="speakable-answer text-stone-700 leading-relaxed">{service.answer}</p>
                <ul className="space-y-2 text-sm text-stone-600">
                  {service.details.map((detail) => (
                    <li key={detail} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brass" aria-hidden />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={service.href}
                  className="inline-flex items-center text-sm font-semibold uppercase tracking-[0.14em] text-ink underline decoration-brass/50 underline-offset-4 hover:text-sage"
                >
                  {service.cta}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
