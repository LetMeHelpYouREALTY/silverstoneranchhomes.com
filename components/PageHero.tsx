import { HeadingVisual } from '@/components/HeadingVisual'
import type { MediaId } from '@/lib/media'
import { cn } from '@/lib/utils'

type PageHeroProps = {
  kicker?: string
  title: string
  description?: string
  mediaId: MediaId
  align?: 'left' | 'center'
  children?: React.ReactNode
}

export function PageHero({
  kicker,
  title,
  description,
  mediaId,
  align = 'left',
  children,
}: PageHeroProps) {
  return (
    <header
      className={cn(
        'mb-12 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end',
        align === 'center' && 'lg:grid-cols-1',
      )}
    >
      <div className={cn(align === 'center' && 'mx-auto max-w-3xl text-center')}>
        {kicker ? (
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-brass">
            {kicker}
          </p>
        ) : null}
        <h1 className="mb-4 font-display text-4xl font-semibold leading-[1.08] text-ink sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {description ? (
          <p className="speakable-answer text-lg leading-relaxed text-stone-700">{description}</p>
        ) : null}
        {children}
      </div>
      <HeadingVisual
        mediaId={mediaId}
        heading={title}
        priority
        showCaption={align !== 'center'}
        className="rounded-none border-stone-300/80"
      />
    </header>
  )
}
