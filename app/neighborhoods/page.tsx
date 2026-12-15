import type { Metadata } from 'next'
import Link from 'next/link'
import { getAllNeighborhoods } from '@/lib/silverstone-neighborhoods'

export const metadata: Metadata = {
  title: 'Silverstone Ranch Enclave Directory',
  description:
    'Every enclave in Silverstone Ranch, Las Vegas 89131, with a short overview of each and a link to its full guide.',
  alternates: { canonical: '/neighborhoods' },
}

export default function NeighborhoodsIndexPage() {
  const neighborhoods = getAllNeighborhoods()
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">Silverstone Ranch Enclave Directory</h1>
      <p className="mt-4 text-lg text-gray-700">
        Pick an enclave to see its homes, streets and what it is like to live there.
      </p>
      <ul className="mt-10 grid gap-6 sm:grid-cols-2">
        {neighborhoods.map((n) => (
          <li key={n.slug} className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900">
              <Link href={`/neighborhoods/${n.slug}`} className="text-blue-700 hover:underline">
                {n.h1.split('|')[0]?.trim() ?? n.h1}
              </Link>
            </h2>
            <p className="mt-2 text-gray-700">{n.metaDescription}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
