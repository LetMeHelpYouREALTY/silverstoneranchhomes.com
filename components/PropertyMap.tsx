'use client'

import { CalendlyPopupLink } from '@/components/calendly/CalendlyPopupLink'
import { GoogleMapEmbed } from '@/components/GoogleMapEmbed'
import { SectionHeading } from '@/components/SectionHeading'

export default function PropertyMap() {
  return (
    <section id="map" className="scroll-mt-20 bg-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading>Property Location</SectionHeading>

        <div className="mb-8 overflow-hidden rounded-2xl border border-gray-200 bg-gray-100 shadow-lg">
          <GoogleMapEmbed
            query="Silverstone Ranch, Las Vegas, NV 89131"
            title="Silverstone Ranch community map"
          />
        </div>

        <div className="bg-blue-50 rounded-lg p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            Discover Silverstone Ranch Living in Centennial Hills, Nevada
          </h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Nestled in the heart of Northwest Las Vegas, Silverstone Ranch offers a prestigious gated luxury oasis
            where modern elegance blends seamlessly with desert charm. Imagine waking up to protected Spring Mountain
            views, stepping outside your Mediterranean-inspired home, and experiencing a community crafted with
            sophistication and convenience in mind.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            This exclusive, guard-gated enclave isn&apos;t just a place to live; it&apos;s a lifestyle upgrade.
            Located just 10 minutes from shopping at Centennial Center, CCSD campuses, and
            the sprawling 680-acre Floyd Lamb Park, every detail has been designed to enhance daily routines.
            The nearby 215 Beltway puts the Strip just 30 minutes away, while healthcare at
            Centennial Hills Hospital is a short drive from the gates.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Beyond its prime location, this luxury Las Vegas community boasts immaculately manicured landscapes,
            resort-style amenities, and Mediterranean-inspired architecture that radiates elegance. Whether
            you&apos;re lounging poolside, exploring nearby nature trails, or enjoying the upscale charm of the
            neighborhood, you&apos;ll see why Centennial Hills remains an actively growing
            Northwest Las Vegas community. Confirm current pricing with Dr. Jan Duffy before you offer. For customized driving directions,{' '}
            <CalendlyPopupLink className="font-semibold text-blue-700 hover:text-blue-800">
              reach out to Dr. Duffy
            </CalendlyPopupLink>{' '}
            and receive a curated relocation guide.
          </p>
        </div>
      </div>
    </section>
  )
}
