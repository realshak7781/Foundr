import { useEffect, useMemo, useRef, useState } from 'react'
import foundersData from '../data/founders.json'
import type { FounderEntry } from '../types/founder'
import { Footer } from '../components/Footer'

type ColumnKey =
  | 'contact'
  | 'company'
  | 'type'
  | 'location'
  | 'remotePolicy'
  | 'experienceRequired'

interface ColumnConfig {
  key: ColumnKey
  label: string
  filterableMode: 'text' | 'select'
}

const COLUMNS: ColumnConfig[] = [
  { key: 'contact', label: 'Contact', filterableMode: 'text' },
  { key: 'company', label: 'Company', filterableMode: 'text' },
  { key: 'type', label: 'Type', filterableMode: 'select' },
  { key: 'location', label: 'Location', filterableMode: 'text' },
  { key: 'remotePolicy', label: 'Remote policy', filterableMode: 'select' },
  {
    key: 'experienceRequired',
    label: 'Experience required',
    filterableMode: 'select',
  },
]

const TYPE_BADGE_STYLES: Record<string, string> = {
  backend: 'bg-sky-50 text-sky-700 border-sky-200',
  fullstack: 'bg-purple-50 text-purple-700 border-purple-200',
  'ai / ml': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'ai/ml': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  frontend: 'bg-amber-50 text-amber-700 border-amber-200',
  product: 'bg-rose-50 text-rose-700 border-rose-200',
}

function getTypeBadgeClasses(type: string): string {
  const normalized = type.trim().toLowerCase()
  if (TYPE_BADGE_STYLES[normalized]) {
    return TYPE_BADGE_STYLES[normalized]
  }
  if (/ai|ml|intelligence|agent/.test(normalized)) {
    return 'bg-emerald-50 text-emerald-700 border-emerald-200'
  }
  if (/fintech|pay|bank|wealth|lending/.test(normalized)) {
    return 'bg-sky-50 text-sky-700 border-sky-200'
  }
  if (/health|bio|climate|clean|space|robot/.test(normalized)) {
    return 'bg-purple-50 text-purple-700 border-purple-200'
  }
  if (/saas|data|analytics|platform|enterprise/.test(normalized)) {
    return 'bg-amber-50 text-amber-700 border-amber-200'
  }
  return 'bg-[#FAFAFA] text-[#3F3F46] border-[#E4E4E7]'
}

function FunnelIcon({ active }: { active: boolean }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={active ? 'text-[#111111]' : 'text-[#71717A]'}
    >
      <path
        d="M1.5 2.5H10.5L7 6.5V9.5L5 10.5V6.5L1.5 2.5Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
    </svg>
  )
}

async function copyTextToClipboard(text: string): Promise<void> {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text)
    return
  }
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.select()
  document.execCommand('copy')
  document.body.removeChild(textarea)
}

const initialEntries = foundersData as FounderEntry[]

/**
 * Displays the locked-viewport founder email directory inside a bordered,
 * self-contained scrollable table card with a sticky header bar.
 */
export function Directory() {
  const [filters, setFilters] = useState<Partial<Record<ColumnKey, string>>>({})
  const [openFilter, setOpenFilter] = useState<ColumnKey | null>(null)
  const [copiedEmails, setCopiedEmails] = useState<Record<string, boolean>>({})
  const timersRef = useRef<Record<string, number>>({})
  const headerRef = useRef<HTMLTableSectionElement | null>(null)

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setOpenFilter(null)
      }
    }
    document.addEventListener('mousedown', handleOutsideClick)
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
    }
  }, [])

  useEffect(() => {
    const timers = timersRef.current
    return () => {
      Object.values(timers).forEach((id) => window.clearTimeout(id))
    }
  }, [])

  const selectOptions = useMemo(() => {
    const unique = (
      getter: (entry: FounderEntry) => string | null | undefined,
    ) =>
      Array.from(
        new Set(
          initialEntries
            .map(getter)
            .filter((v): v is string => Boolean(v && v.trim())),
        ),
      )
    return {
      type: unique((e) => e.type),
      remotePolicy: unique((e) => e.remotePolicy),
      experienceRequired: unique((e) => e.experienceRequired),
    }
  }, [])

  const filteredEntries = useMemo(() => {
    return initialEntries.filter((entry) => {
      const contactQuery = filters.contact?.trim().toLowerCase()
      if (contactQuery) {
        const matchesContact = entry.contacts.some(
          (c) =>
            c.email.toLowerCase().includes(contactQuery) ||
            (c.label ?? c.roleOrTitle ?? '').toLowerCase().includes(contactQuery),
        )
        if (!matchesContact) return false
      }

      const companyQuery = filters.company?.trim().toLowerCase()
      if (companyQuery) {
        const matchesCompany =
          entry.company.toLowerCase().includes(companyQuery) ||
          (entry.domain ?? '').toLowerCase().includes(companyQuery)
        if (!matchesCompany) return false
      }

      if (filters.type && entry.type !== filters.type) return false

      const locationQuery = filters.location?.trim().toLowerCase()
      if (
        locationQuery &&
        !(entry.location ?? '').toLowerCase().includes(locationQuery)
      ) {
        return false
      }

      if (
        filters.remotePolicy &&
        entry.remotePolicy !== filters.remotePolicy
      ) {
        return false
      }

      if (
        filters.experienceRequired &&
        entry.experienceRequired !== filters.experienceRequired
      ) {
        return false
      }

      return true
    })
  }, [filters])

  const hasActiveFilters = Object.values(filters).some((v) => Boolean(v?.trim()))

  const handleCopyEmail = async (email: string) => {
    try {
      await copyTextToClipboard(email)
      setCopiedEmails((prev) => ({ ...prev, [email]: true }))
      if (timersRef.current[email]) {
        window.clearTimeout(timersRef.current[email])
      }
      timersRef.current[email] = window.setTimeout(() => {
        setCopiedEmails((prev) => ({ ...prev, [email]: false }))
        delete timersRef.current[email]
      }, 2000)
    } catch {
      // Clipboard denied by browser permissions
    }
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-white">
      <div className="mx-auto flex min-h-0 w-full max-w-[1280px] flex-1 flex-col px-4 pt-[84px] pb-1 sm:px-6">
        <div className="mb-4 flex shrink-0 flex-wrap items-baseline justify-between gap-3">
          <div>
            <h1 className="text-xl font-semibold tracking-tight text-[#111111]">
              Founder Directory
            </h1>
            <p className="mt-1 text-[13px] text-[#737373]">
              {filteredEntries.length}{' '}
              {filteredEntries.length === 1 ? 'company' : 'companies'}
            </p>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={() => {
                setFilters({})
                setOpenFilter(null)
              }}
              className="cursor-pointer text-[12px] font-medium text-[#52525B] underline-offset-4 hover:text-[#111111] hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>

        <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-[#D4D4D8] bg-white">
          <div className="directory-scroll flex-1 overflow-auto">
            <table className="w-full min-w-[1000px] border-separate border-spacing-0 text-left">
              <thead
                ref={headerRef}
                className="sticky top-0 z-10 bg-[#F4F4F5]"
              >
                <tr>
                  {COLUMNS.map((col) => {
                    const activeValue = filters[col.key] ?? ''
                    const isOpen = openFilter === col.key

                    return (
                      <th
                        key={col.key}
                        scope="col"
                        className="relative border-b border-[#D4D4D8] bg-[#F4F4F5] px-5 py-3 text-[13px] font-semibold whitespace-nowrap text-[#111111]"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setOpenFilter((prev) =>
                              prev === col.key ? null : col.key,
                            )
                          }
                          aria-expanded={isOpen}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded py-0.5 text-left transition-colors hover:text-[#000000] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                        >
                          <span>{col.label}</span>
                          <FunnelIcon active={Boolean(activeValue)} />
                        </button>

                        {isOpen && (
                          <div className="absolute top-full left-4 z-20 mt-1 w-56 rounded-xl border border-[#D4D4D8] bg-white p-2.5">
                            {col.filterableMode === 'text' ? (
                              <input
                                type="search"
                                autoFocus
                                value={activeValue}
                                onChange={(e) =>
                                  setFilters((prev) => ({
                                    ...prev,
                                    [col.key]: e.target.value,
                                  }))
                                }
                                placeholder={`Filter ${col.label.toLowerCase()}...`}
                                className="w-full rounded-md border border-[#E5E5E5] bg-white px-2.5 py-1.5 text-[12px] font-normal text-[#111111] placeholder:text-[#737373] focus:border-[#111111] focus:outline-none"
                              />
                            ) : (
                              <div className="flex flex-col gap-1">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setFilters((prev) => ({
                                      ...prev,
                                      [col.key]: '',
                                    }))
                                    setOpenFilter(null)
                                  }}
                                  className={`cursor-pointer rounded px-2 py-1 text-left text-[12px] font-medium ${
                                    !activeValue
                                      ? 'bg-[#111111] text-white'
                                      : 'text-[#52525B] hover:bg-[#F4F4F5]'
                                  }`}
                                >
                                  All
                                </button>
                                {selectOptions[
                                  col.key as keyof typeof selectOptions
                                ].map((option) => (
                                  <button
                                    key={option}
                                    type="button"
                                    onClick={() => {
                                      setFilters((prev) => ({
                                        ...prev,
                                        [col.key]: option,
                                      }))
                                      setOpenFilter(null)
                                    }}
                                    className={`cursor-pointer rounded px-2 py-1 text-left text-[12px] font-normal ${
                                      activeValue === option
                                        ? 'bg-[#111111] font-medium text-white'
                                        : 'text-[#18181B] hover:bg-[#F4F4F5]'
                                    }`}
                                  >
                                    {option}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </th>
                    )
                  })}
                </tr>
              </thead>

              <tbody className="divide-y divide-[#E4E4E7] [&>tr+tr>td]:border-t [&>tr+tr>td]:border-[#E4E4E7]">
                {filteredEntries.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-5 py-12 text-center text-[13px] text-[#737373]"
                    >
                      No matching companies found.
                    </td>
                  </tr>
                ) : (
                  filteredEntries.map((entry) => (
                    <tr
                      key={entry.id}
                      className="align-top transition-colors hover:bg-[#FAFAFA]"
                    >
                      <td className="min-w-[290px] px-5 py-4">
                        <div className="flex flex-col gap-2.5">
                          {entry.contacts.map((contact) => {
                            const subtitle = contact.label ?? contact.roleOrTitle
                            const isCopied = Boolean(copiedEmails[contact.email])

                            return (
                              <div
                                key={contact.email}
                                className="flex items-start justify-between gap-3"
                              >
                                <div className="min-w-0">
                                  <div className="font-mono text-[13px] whitespace-nowrap text-[#111111]">
                                    {contact.email}
                                  </div>
                                  {subtitle && (
                                    <div className="mt-0.5 text-[11px] text-[#737373]">
                                      {subtitle}
                                    </div>
                                  )}
                                </div>

                                <button
                                  type="button"
                                  onClick={() => handleCopyEmail(contact.email)}
                                  aria-label={`Copy ${contact.email}`}
                                  className={`shrink-0 cursor-pointer rounded-md border px-2.5 py-1 text-[12px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
                                    isCopied
                                      ? 'border-[#111111] bg-[#111111] text-white'
                                      : 'border-[#E5E5E5] bg-white text-[#111111] hover:border-[#111111]'
                                  }`}
                                >
                                  {isCopied ? 'Copied ✓' : 'Copy'}
                                </button>
                              </div>
                            )
                          })}
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <div className="text-[13px] font-medium text-[#111111]">
                          {entry.company}
                        </div>
                        {entry.domain &&
                        entry.domain.trim().toUpperCase() !== 'NONE' ? (
                          <a
                            href={`https://${entry.domain}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-0.5 inline-block font-mono text-[12px] text-[#737373] underline-offset-2 hover:text-[#111111] hover:underline"
                          >
                            {entry.domain}
                          </a>
                        ) : (
                          <span className="mt-0.5 inline-block font-mono text-[11px] text-[#737373]">
                            —
                          </span>
                        )}
                      </td>

                      <td className="px-5 py-4">
                        {entry.type ? (
                          <span
                            className={`inline-flex max-w-[220px] items-center rounded-xl border px-2.5 py-0.5 text-[11px] font-medium leading-snug ${getTypeBadgeClasses(
                              entry.type,
                            )}`}
                          >
                            {entry.type}
                          </span>
                        ) : (
                          <span className="text-[13px] text-[#737373]">—</span>
                        )}
                      </td>

                      <td className="px-5 py-4 text-[13px] text-[#18181B]">
                        {entry.location?.trim() || (
                          <span className="text-[#737373]">—</span>
                        )}
                      </td>

                      <td className="px-5 py-4 text-[13px] text-[#18181B]">
                        {entry.remotePolicy?.trim() || (
                          <span className="text-[#737373]">—</span>
                        )}
                      </td>

                      <td className="px-5 py-4 text-[13px] text-[#18181B]">
                        {entry.experienceRequired?.trim() ? (
                          <span className="inline-flex items-center rounded-md bg-[#F4F4F5] px-2 py-0.5 text-[12px] font-medium whitespace-nowrap text-[#18181B]">
                            {entry.experienceRequired}
                          </span>
                        ) : (
                          <span className="text-[#737373]">—</span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
