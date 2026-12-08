import Image from 'next/image'
import Link from 'next/link'
import { SectionHeading } from '@/components/SectionHeading'
import { MEDIA_ASSETS } from '@/lib/media'
import { hasWatchableVideo, YOUTUBE_EMBED_URL } from '@/lib/video-config'

const poster = MEDIA_ASSETS['section-video-tour']

export default function VideoSection() {
  return (
    <section id="video" className="scroll-mt-20 bg-gray-50 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <SectionHeading className="text-center" mediaId="section-video-tour">
          Silverstone Ranch Virtual Tour
        </SectionHeading>

        <div className="mb-8 aspect-video overflow-hidden rounded-lg bg-gray-100">
          {hasWatchableVideo && YOUTUBE_EMBED_URL ? (
            <iframe
              title="Silverstone Ranch Virtual Community Tour"
              src={YOUTUBE_EMBED_URL}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          ) : (
            <Image
              src={poster.localPath}
              alt={poster.alt}
              width={poster.width}
              height={poster.height}
              className="h-full w-full object-cover"
              sizes="(max-width: 896px) 100vw, 896px"
            />
          )}
        </div>

        <div className="text-center">
          <p className="mb-4 text-gray-700">
            {hasWatchableVideo
              ? 'Watch the community tour, then schedule a live walk-through of signature residences, parks, and neighborhood amenities.'
              : 'Schedule a live virtual or private in-person tour of Silverstone Ranch residences, parks, and neighborhood amenities.'}
          </p>
          <Link
            href="/book-tour"
            className="inline-block rounded-lg bg-blue-600 px-6 py-3 text-white transition-colors hover:bg-blue-700"
          >
            Schedule a Live Virtual Tour
          </Link>
        </div>
      </div>
    </section>
  )
}
