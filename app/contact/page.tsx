import type { Metadata } from 'next'
import { CONTACT_INFO } from '@/lib/contact-info'
import { seoAbsoluteTitle, withShareImage } from '@/lib/metadata'
import { SeoJsonLd } from '@/components/SeoJsonLd'
import { buildAction, buildFaqSchema, buildServiceSchema, buildWebPageSchema } from '@/lib/seo'
import { CONTACT_FAQS } from '@/lib/hyperlocal-faqs'
import ContactPageClient from './ContactPageClient'

export const metadata: Metadata = {
  title: seoAbsoluteTitle('Contact Dr. Jan Duffy | Silverstone Ranch Las Vegas'),
  description:
    `Contact ${CONTACT_INFO.agentName} for Silverstone Ranch Las Vegas (89131) tours, valuations, and HOA guidance. Call ${CONTACT_INFO.phone.display} or schedule online.`,
  alternates: {
    canonical: '/contact',
  },
  openGraph: withShareImage(
    {
    title: 'Contact Dr. Jan Duffy | Silverstone Ranch Las Vegas',
    description:
      `Call ${CONTACT_INFO.phone.display} or book a Silverstone Ranch strategy session—tours, valuations, and HOA guidance.`,
    url: `${CONTACT_INFO.website.base}/contact`,
    type: 'website',
  },
    'Contact Dr. Jan Duffy at Silverstone Ranch',
  ),
}

export default function ContactPage() {
  const path = '/contact'
  const pageSchema = buildWebPageSchema({
    path,
    name: 'Contact Dr. Jan Duffy — Silverstone Ranch Las Vegas',
    description:
      `Contact ${CONTACT_INFO.agentName} for Silverstone Ranch Las Vegas tours, valuations, and HOA guidance.`,
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Contact', path },
    ],
  })

  const conciergeServiceSchema = buildServiceSchema({
    name: 'Silverstone Ranch Concierge Desk',
    description:
      'Concierge support for property tours, HOA documents, relocation resources, and valuation consults within Silverstone Ranch.',
    serviceType: ['CustomerService', 'RealEstateConsultation'],
    actions: [
      buildAction({
        type: 'ContactAction',
        name: `Call ${CONTACT_INFO.businessName}`,
        target: `tel:${CONTACT_INFO.phone.tel}`,
      }),
      buildAction({
        type: 'ContactAction',
        name: 'Email Dr. Jan Duffy',
        target: `mailto:${CONTACT_INFO.email}`,
      }),
      buildAction({
        type: 'ScheduleAction',
        name: 'Chat with Concierge',
        target: CONTACT_INFO.chat.url,
      }),
    ],
  })

  const faqSchema = buildFaqSchema(
    path,
    CONTACT_FAQS.map((f) => ({ question: f.question, answer: f.answer })),
    ['.speakable-answer'],
  )

  const schemaData = [pageSchema, conciergeServiceSchema, faqSchema].filter(Boolean)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white py-20 px-4 sm:px-6 lg:px-8">
      <SeoJsonLd id="contact-page" data={schemaData as Record<string, unknown>[]} />
      <ContactPageClient faqs={CONTACT_FAQS.map((f) => ({ question: f.question, answer: f.answer }))} />
    </div>
  )
}

