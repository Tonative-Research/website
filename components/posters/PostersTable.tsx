'use client'

import { useMemo, useState } from 'react'
import type { Poster } from '@/data/postersData'

const th =
  'px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-700 uppercase dark:text-gray-300'

export default function PostersTable({ posters }: { posters: Poster[] }) {
  const years = useMemo(
    () => Array.from(new Set(posters.map((p) => p.year))).sort((a, b) => b - a),
    [posters]
  )
  const [activeYears, setActiveYears] = useState<number[]>([])

  const toggleYear = (year: number) =>
    setActiveYears((prev) =>
      prev.includes(year) ? prev.filter((y) => y !== year) : [...prev, year]
    )

  const rows = useMemo(
    () =>
      posters
        .filter((p) => activeYears.length === 0 || activeYears.includes(p.year))
        .sort((a, b) => b.year - a.year || a.title.localeCompare(b.title)),
    [posters, activeYears]
  )

  return (
    <>
      {/* Year filter, shown once there is more than one year */}
      {years.length > 1 && (
        <div className="mb-6 flex flex-wrap gap-3">
          {years.map((year) => (
            <label
              key={year}
              className="flex h-9 shrink-0 cursor-pointer items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 text-sm font-medium transition-colors hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
            >
              <input
                type="checkbox"
                checked={activeYears.includes(year)}
                onChange={() => toggleYear(year)}
                className="text-primary-600 focus:ring-primary-500 h-4 w-4 rounded border-gray-300 focus:ring-2 dark:border-gray-600 dark:bg-gray-700"
              />
              <span>{year}</span>
            </label>
          ))}
        </div>
      )}

      {/* Posters Table */}
      <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-900">
                <th className={th}>Year</th>
                <th className={th}>Poster Title</th>
                <th className={th}>Author(s)</th>
                <th className={th}>Link</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {rows.map((poster) => (
                <tr
                  key={poster.link}
                  className="dark:hover:bg-gray-750 transition-colors hover:bg-gray-50"
                >
                  <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                    {poster.year}
                  </td>
                  <td className="min-w-[16rem] px-6 py-4 text-sm font-medium text-gray-900 dark:text-white">
                    {poster.title}
                  </td>
                  <td className="min-w-[12rem] px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                    {poster.authors}
                  </td>
                  <td className="px-6 py-4 text-sm whitespace-nowrap">
                    <a
                      href={poster.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary-500 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-semibold underline"
                    >
                      View Poster
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
