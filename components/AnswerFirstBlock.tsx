import { SectionHeading } from '@/components/SectionHeading'
import type { MediaId } from '@/lib/media'
import { cn } from '@/lib/utils'

type AnswerFirstBlockProps = {
  question: string
  answer: string
  points?: string[]
  mediaId?: MediaId
  className?: string
  as?: 'h2' | 'h3'
}

/**
 * AEO pattern: H2/H3 as the natural-language question, first paragraph as the direct answer.
 */
export function AnswerFirstBlock({
  question,
  answer,
  points,
  mediaId,
  className,
  as = 'h2',
}: AnswerFirstBlockProps) {
  return (
    <section className={cn('space-y-4', className)}>
      <SectionHeading as={as} mediaId={mediaId}>
        {question}
      </SectionHeading>
      <p className="speakable-answer text-lg leading-relaxed text-stone-700">{answer}</p>
      {points?.length ? (
        <ul className="space-y-2 text-stone-600">
          {points.map((point) => (
            <li key={point} className="flex gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brass" aria-hidden />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  )
}
