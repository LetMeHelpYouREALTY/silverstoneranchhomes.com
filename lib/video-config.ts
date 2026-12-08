/**
 * Optional hosted video for /video watch-page eligibility.
 *
 * Google Video indexing requires a real player on a dedicated watch page plus
 * VideoObject.contentUrl or VideoObject.embedUrl. Until an owned YouTube (or
 * mp4) asset exists, leave NEXT_PUBLIC_YOUTUBE_VIDEO_ID unset so we do not emit
 * VideoObject markup that GSC flags as incomplete.
 *
 * Set in Vercel:
 *   NEXT_PUBLIC_YOUTUBE_VIDEO_ID=xxxxxxxxxxx
 * Optional:
 *   NEXT_PUBLIC_YOUTUBE_UPLOAD_DATE=2026-06-01
 */
const rawId = process.env.NEXT_PUBLIC_YOUTUBE_VIDEO_ID?.trim() || ''

/** 11-char YouTube IDs only — reject accidental full URLs or empty values. */
export const YOUTUBE_VIDEO_ID = /^[\w-]{11}$/.test(rawId) ? rawId : null

export const YOUTUBE_UPLOAD_DATE =
  process.env.NEXT_PUBLIC_YOUTUBE_UPLOAD_DATE?.trim() || '2026-06-01'

export const YOUTUBE_EMBED_URL = YOUTUBE_VIDEO_ID
  ? `https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}`
  : null

export const YOUTUBE_WATCH_URL = YOUTUBE_VIDEO_ID
  ? `https://www.youtube.com/watch?v=${YOUTUBE_VIDEO_ID}`
  : null

export const hasWatchableVideo = Boolean(YOUTUBE_EMBED_URL)
