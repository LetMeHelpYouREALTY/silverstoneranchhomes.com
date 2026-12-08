import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { CONTACT_INFO } from '@/lib/contact-info'
import { buildHyperlocalTitle, buildPageTitle, withShareImage } from '@/lib/metadata'
import { SeoJsonLd } from '@/components/SeoJsonLd'
import { FaqSection } from '@/components/FaqSection'
import { VIDEO_FAQS } from '@/lib/hyperlocal-faqs'
import { buildFaqSchema, buildVideoObjectSchema, buildWebPageSchema } from '@/lib/seo'
import { absoluteMediaUrl, MEDIA_ASSETS } from '@/lib/media'
import { SectionHeading } from '@/components/SectionHeading'
import {
  hasWatchableVideo,
  YOUTUBE_EMBED_URL,
  YOUTUBE_UPLOAD_DATE,
} from '@/lib/video-config'

const path = '/video'
const faqs = VIDEO_FAQS.map((f) => ({ question: f.question, answer: f.answer }))
const thumbnailUrl = absoluteMediaUrl('section-video-tour')
const poster = MEDIA_ASSETS['section-video-tour']

export const metadata: Metadata = {
  title: buildHyperlocalTitle(
    hasWatchableVideo
      ? 'Silverstone Ranch Video Tours'
      : 'Silverstone Ranch Virtual Tours'
  ),
  description: hasWatchableVideo
    ? `Watch Silverstone Ranch (89131) community video and schedule a live walk-through with ${CONTACT_INFO.agentName} for Centennial Hills buyers.`
    : `Schedule a live virtual or in-person Silverstone Ranch (89131) tour with ${CONTACT_INFO.agentName}—preview homes, amenities, and Centennial Hills access.`,
  alternates: {
    canonical: '/video',
  },
  openGraph: withShareImage(
    {
      title: buildPageTitle(
        hasWatchableVideo ? 'Video Tour Library' : 'Virtual Tour Booking'
      ),
      description: hasWatchableVideo
        ? 'Stream the Silverstone Ranch community tour, then book a live walk-through with Dr. Jan Duffy.'
        : 'Book a live virtual or private in-person tour of Silverstone Ranch homes and amenities with Dr. Jan Duffy.',
      url: `${CONTACT_INFO.website.base}/video`,
      type: 'website',
    },
    'Silverstone Ranch video tour'
  ),
}

export default function VideoPage() {
  const pageSchema = buildWebPageSchema({
    path,
    name: hasWatchableVideo
      ? 'Silverstone Ranch Video Library'
      : 'Silverstone Ranch Virtual Tours',
    description: hasWatchableVideo
      ? 'Dedicated watch page for the Silverstone Ranch community video tour, with booking for live walk-throughs.'
      : 'Book a live virtual or in-person tour of Silverstone Ranch homes, amenities, and Centennial Hills neighborhoods.',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: hasWatchableVideo ? 'Video' : 'Virtual Tours', path },
    ],
  })

  const videoSchema =
    hasWatchableVideo && YOUTUBE_EMBED_URL
      ? buildVideoObjectSchema({
          path,
          name: 'Silverstone Ranch Virtual Community Tour',
          description:
            'Community video tour of Silverstone Ranch homes, amenities, and Centennial Hills lifestyle—schedule a live session with Dr. Jan Duffy.',
          thumbnailUrl,
          uploadDate: YOUTUBE_UPLOAD_DATE,
          embedUrl: YOUTUBE_EMBED_URL,
        })
      : null

  const faqSchema = buildFaqSchema(path, faqs, ['.speakable-answer'])
  const schemaData = [pageSchema, videoSchema, faqSchema].filter(Boolean)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white py-20 px-4 sm:px-6 lg:px-8">
      <SeoJsonLd id="video" data={schemaData as Record<string, unknown>[]} />
      <div className="mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            {hasWatchableVideo
              ? 'Silverstone Ranch Virtual Tour & Video'
              : 'Silverstone Ranch Virtual Tours'}
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {hasWatchableVideo
              ? 'Watch the community tour below, then schedule a live walk-through of featured residences, parks, and gated enclaves with Dr. Jan Duffy.'
              : 'Preview Silverstone Ranch with a live FaceTime or Zoom walk-through, then book a private in-person tour of homes, parks, and gated enclaves.'}
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-xl p-8 md:p-12 mb-12">
          <SectionHeading mediaId="section-video-tour">
            {hasWatchableVideo ? 'Property Virtual Tour' : 'Book a Live Virtual Tour'}
          </SectionHeading>

          {hasWatchableVideo && YOUTUBE_EMBED_URL ? (
            <div className="mb-8 overflow-hidden rounded-2xl border border-blue-100 bg-black aspect-video">
              <iframe
                title="Silverstone Ranch Virtual Community Tour"
                src={YOUTUBE_EMBED_URL}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          ) : (
            <div className="mb-8 overflow-hidden rounded-2xl border border-blue-100 bg-slate-100">
              <Image
                src={poster.localPath}
                alt={poster.alt}
                width={poster.width}
                height={poster.height}
                className="h-auto w-full object-cover"
                sizes="(max-width: 896px) 100vw, 896px"
                priority
              />
            </div>
          )}

          <div className="rounded-2xl border border-blue-100 bg-blue-50 p-6 text-center">
            <p className="mb-4 text-lg text-gray-700">
              {hasWatchableVideo
                ? 'Ready for a live walk-through of interiors, outdoor living, and guard-gate access? Schedule with Dr. Jan Duffy.'
                : 'Dr. Jan Duffy coordinates live virtual tours and private on-site showings for Silverstone Ranch buyers relocating to ZIP 89131.'}
            </p>
            <Link
              href="/book-tour"
              className="inline-block rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-xl"
            >
              Schedule a Live Virtual Tour
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-xl p-8 md:p-12 mb-12">
          <SectionHeading className="text-center" showImage={false}>
            Why Take a Virtual Tour?
          </SectionHeading>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-lg bg-gray-50 p-6 text-center">
              <h3 className="mb-2 font-semibold text-gray-900">Explore at Your Pace</h3>
              <p className="text-sm text-gray-600">
                Review layouts, finishes, and outdoor space before committing to a gate appointment.
              </p>
            </div>
            <div className="rounded-lg bg-gray-50 p-6 text-center">
              <h3 className="mb-2 font-semibold text-gray-900">View from Anywhere</h3>
              <p className="text-sm text-gray-600">
                Join from another state while Dr. Duffy walks active Silverstone Ranch listings live.
              </p>
            </div>
            <div className="rounded-lg bg-gray-50 p-6 text-center">
              <h3 className="mb-2 font-semibold text-gray-900">Flexible Scheduling</h3>
              <p className="text-sm text-gray-600">
                Book evening or weekend slots that match Centennial Hills commute windows.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 p-8 text-center text-white shadow-xl md:p-12">
          <h2 className="mb-4 text-3xl font-bold">Ready for an In-Person Tour?</h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-blue-100">
            After a virtual session, schedule a private on-site tour to walk Silverstone Ranch
            neighborhoods, parks, and residences with Dr. Jan Duffy.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/book-tour"
              className="rounded-lg bg-white px-8 py-3 font-semibold text-blue-600 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-blue-50 hover:shadow-xl"
            >
              Book an In-Person Tour
            </Link>
            <Link
              href="/request-info"
              className="rounded-lg border-2 border-white bg-blue-500 px-8 py-3 font-semibold text-white transition-all hover:bg-blue-400"
            >
              Request More Information
            </Link>
          </div>
        </div>

        <FaqSection
          faqs={faqs}
          heading="Silverstone Ranch Virtual Tour FAQs"
          className="mx-auto max-w-4xl"
        />
      </div>
    </div>
  )
}
