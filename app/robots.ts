import { MetadataRoute } from 'next'
import { CONTACT_INFO } from '@/lib/contact-info'

/**
 * AEO/GEO crawler policy (Parallel research 2026-12-08):
 * Allow search / user-fetch bots that cite pages; restrict foundation-model
 * training crawlers. Path disallow lists must be repeated per named group.
 */
const SEARCH_AND_FETCH_ALLOW = [
  'OAI-SearchBot',
  'ChatGPT-User',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Applebot',
  'Amazonbot',
  'meta-externalfetcher',
  'YouBot',
  'Diffbot',
] as const

const TRAINING_DISALLOW = [
  'GPTBot',
  'ClaudeBot',
  'anthropic-ai',
  'Google-Extended',
  'Applebot-Extended',
  'cohere-ai',
  'CCBot',
  'Bytespider',
  'meta-externalagent',
] as const

const PRIVATE_PATHS = ['/api/', '/scripts/', '/reports/', '/assets/', '/static/']

export default function robots(): MetadataRoute.Robots {
  const baseUrl = CONTACT_INFO.website.base
  const host = new URL(baseUrl).host

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: PRIVATE_PATHS,
      },
      ...SEARCH_AND_FETCH_ALLOW.map((userAgent) => ({
        userAgent,
        allow: '/',
        disallow: PRIVATE_PATHS,
      })),
      ...TRAINING_DISALLOW.map((userAgent) => ({
        userAgent,
        disallow: '/',
      })),
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host,
  }
}
