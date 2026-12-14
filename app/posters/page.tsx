import { genPageMetadata } from 'app/seo'
import Link from 'next/link'
import postersData from '@/data/postersData'
import PostersTable from '@/components/posters/PostersTable'

export const metadata = genPageMetadata({
  title: 'Data Academy Posters',
  description:
    'Capstone posters from Tonative Data Academy participants: African language datasets for speech, translation, dialects and more, curated during the 6-week program.',
  keywords: [
    'Tonative Data Academy posters',
    'African language dataset posters',
    'Data Academy capstone projects',
    'African NLP student projects',
    'African language data curation',
  ],
})

export default function PostersPage() {
  return (
    <main className="w-full bg-white dark:bg-gray-950">
      {/* Hero */}
      <section className="from-primary-900 via-primary-800 relative overflow-hidden bg-linear-to-br to-slate-950 py-16 lg:py-24">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-size-[42px_42px]" />
        <div className="relative container mx-auto px-6 sm:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1
              className="mb-4 text-4xl font-bold tracking-tight text-white sm:text-5xl"
              style={{ fontFamily: 'var(--font-header)' }}
            >
              Data Academy <span className="text-accent-400">Posters</span>
            </h1>
            <p className="mx-auto max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg">
              Capstone posters presented by participants of the Tonative Data Academy, each
              documenting an African language dataset they curated during the program.
            </p>
          </div>
        </div>
      </section>

      {/* Posters Section */}
      <section className="bg-gray-50 py-12 dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-10">
          <h2 className="mb-4 text-2xl leading-tight font-bold tracking-[-0.015em] text-gray-900 dark:text-white">
            All Posters
          </h2>
          <PostersTable posters={postersData} />

          <p className="mt-8 text-center text-sm text-gray-600 dark:text-gray-400">
            Want to build your own dataset?{' '}
            <Link
              href="/services/data-academy"
              className="text-primary-600 dark:text-primary-400 font-medium underline hover:no-underline"
            >
              Join the Tonative Data Academy
            </Link>
          </p>
        </div>
      </section>
    </main>
  )
}
