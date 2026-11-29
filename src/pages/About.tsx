import { useEffect, useRef, useState } from 'react'

type DispatchChannel = 'twitter' | 'email'

interface VibePreset {
  id: string
  label: string
  subject: string
  note: string
}

const CONTACT_HANDLE = '@Sharique955'
const CONTACT_EMAIL = 'akhtersharique75@gmail.com'

const VIBE_PRESETS: VibePreset[] = [
  {
    id: 'loved',
    label: 'Loved Foundr',
    subject: 'Loved Foundr',
    note: 'Loved Foundr — clean taste, zero ATS fluff.',
  },
  {
    id: 'hiring',
    label: 'Founder / Hiring',
    subject: 'Founder / Hiring via Foundr',
    note: 'Hey Sharique, reaching out from a startup team — let’s chat.',
  },
  {
    id: 'hi',
    label: 'Say hi',
    subject: 'Hey Sharique',
    note: 'Hey Sharique, just wanted to say hi and connect!',
  },
]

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

function DiagonalArrowIcon() {
  return (
    <svg
      width="11"
      height="11"
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
      aria-hidden="true"
    >
      <path
        d="M3.5 8.5L8.5 3.5M8.5 3.5H4.5M8.5 3.5V7.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/**
 * Editorial CTO memo page with manifesto copy and an interactive Dual-Channel
 * Dispatch Dock supporting Twitter/X handle copying, DM launch, and 1-line email dispatch.
 */
export function About() {
  const [channel, setChannel] = useState<DispatchChannel>('twitter')
  const [copiedKey, setCopiedKey] = useState<'handle' | 'email' | null>(null)
  const [selectedVibe, setSelectedVibe] = useState<string | null>(null)
  const [note, setNote] = useState('')
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
      }
    }
  }, [])

  const handleCopy = async (key: 'handle' | 'email', value: string) => {
    try {
      await copyTextToClipboard(value)
      setCopiedKey(key)
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
      }
      timerRef.current = window.setTimeout(() => {
        setCopiedKey(null)
        timerRef.current = null
      }, 2000)
    } catch {
      // Clipboard blocked by browser permissions
    }
  }

  const activePreset = VIBE_PRESETS.find((v) => v.id === selectedVibe)
  const mailSubject = activePreset?.subject ?? 'Reaching out via Foundr'
  const mailBody = note.trim() || 'Hey Sharique!'
  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    mailSubject,
  )}&body=${encodeURIComponent(mailBody)}`

  return (
    <section
      aria-label="About Sharique"
      className="mx-auto w-full max-w-xl px-4 sm:px-0"
    >
      <div className="overflow-hidden rounded-2xl border border-[#D4D4D8] bg-white">
        <div className="flex items-center justify-between border-b border-[#E4E4E7] bg-[#FAFAFA] px-6 py-3.5">
          <div className="flex items-center gap-2">
            <span
              className="inline-block h-[5px] w-[5px] shrink-0 rounded-full bg-[#7ED321]"
              aria-hidden="true"
            />
            <span className="font-mono text-[11px] tracking-wider text-[#737373]">
              ABOUT // CTO_MEMO
            </span>
          </div>

          <span className="rounded-md border border-[#E4E4E7] bg-white px-2 py-0.5 font-mono text-[11px] text-[#18181B]">
            ANTI-ATS
          </span>
        </div>

        <div className="space-y-4 p-7 md:p-9">
          <h1 className="text-2xl font-semibold tracking-tight text-[#111111]">
            About
          </h1>

          <p className="text-[13px] leading-relaxed text-[#18181B]">
            hi, im sharique.
          </p>

          <p className="text-[13px] leading-relaxed text-[#18181B]">
            im the{' '}
            <span className="rounded-xl border border-[#E4E4E7] bg-[#F4F4F5] px-2 py-0.5 font-semibold text-[#111111]">
              CTO (Chief Taste Officer)
            </span>{' '}
            of this site.
          </p>

          <p className="text-[13px] leading-relaxed text-[#18181B]">
            Its cool to get rejected by a{' '}
            <span className="font-semibold text-[#111111] underline decoration-[#7ED321] decoration-2 underline-offset-4">
              Foundr
            </span>
            , but it&apos;s absolutely not cool get rejected by{' '}
            <span className="font-mono text-[12px] text-[#737373] line-through decoration-red-400/70">
              ATS systems
            </span>
            .
          </p>

          <p className="text-[13px] leading-relaxed text-[#18181B]">
            But if you love the work do reach out!
          </p>

          <p className="pt-1 font-mono text-[12px] text-[#737373]">
            thanks for visiting!
          </p>
        </div>

        <div className="border-t border-[#E4E4E7] bg-[#FAFAFA]/70 p-6 md:p-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-[12px] tracking-wider text-[#737373] uppercase">
              Reach the CTO
            </span>

            <div
              role="tablist"
              aria-label="Contact channel"
              className="inline-flex rounded-full border border-[#E4E4E7] bg-[#EFEFEF] p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={channel === 'twitter'}
                onClick={() => setChannel('twitter')}
                className={`cursor-pointer rounded-full px-3.5 py-1 text-xs font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
                  channel === 'twitter'
                    ? 'bg-[#111111] text-white'
                    : 'text-[#52525B] hover:text-[#111111]'
                }`}
              >
                Twitter / X
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={channel === 'email'}
                onClick={() => setChannel('email')}
                className={`cursor-pointer rounded-full px-3.5 py-1 text-xs font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
                  channel === 'email'
                    ? 'bg-[#111111] text-white'
                    : 'text-[#52525B] hover:text-[#111111]'
                }`}
              >
                Email
              </button>
            </div>
          </div>

          {channel === 'twitter' ? (
            <div
              role="tabpanel"
              aria-label="Twitter / X"
              className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#D4D4D8] bg-white p-4"
            >
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="#111111"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 0 0 1.88-2.38 8.59 8.59 0 0 1-2.72 1.04 4.28 4.28 0 0 0-7.32 3.91A12.16 12.16 0 0 1 3 4.79a4.28 4.28 0 0 0 1.32 5.72 4.24 4.24 0 0 1-1.94-.54v.05a4.28 4.28 0 0 0 3.44 4.2 4.3 4.3 0 0 1-1.93.07 4.29 4.29 0 0 0 4 2.98A8.59 8.59 0 0 1 2 19.54a12.13 12.13 0 0 0 6.56 1.92c7.88 0 12.2-6.53 12.2-12.2 0-.19 0-.37-.01-.56A8.72 8.72 0 0 0 24 6.59a8.5 8.5 0 0 1-2.54.7z" />
                  </svg>
                  <span className="font-mono text-[13px] font-medium text-[#111111]">
                    {CONTACT_HANDLE}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <span
                    className="inline-block h-[5px] w-[5px] shrink-0 rounded-full bg-[#7ED321]"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[11px] text-[#737373]">
                    Fastest reply
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy('handle', CONTACT_HANDLE)}
                  className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
                    copiedKey === 'handle'
                      ? 'border-[#111111] bg-[#111111] text-white'
                      : 'border-[#E4E4E7] bg-white text-[#111111] hover:border-[#111111]'
                  }`}
                >
                  {copiedKey === 'handle' ? 'Copied ✓' : 'Copy Handle'}
                </button>

                <a
                  href="https://x.com/Sharique955"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-[#111111] px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-black/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                >
                  <span>DM on X</span>
                  <DiagonalArrowIcon />
                </a>
              </div>
            </div>
          ) : (
            <div
              role="tabpanel"
              aria-label="Email"
              className="space-y-3 rounded-xl border border-[#D4D4D8] bg-white p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[13px] font-medium text-[#111111]">
                  {CONTACT_EMAIL}
                </span>

                <button
                  type="button"
                  onClick={() => handleCopy('email', CONTACT_EMAIL)}
                  className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
                    copiedKey === 'email'
                      ? 'border-[#111111] bg-[#111111] text-white'
                      : 'border-[#E4E4E7] bg-white text-[#111111] hover:border-[#111111]'
                  }`}
                >
                  {copiedKey === 'email' ? 'Copied ✓' : 'Copy Email'}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {VIBE_PRESETS.map((preset) => {
                  const isActive = selectedVibe === preset.id
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => {
                        setSelectedVibe(preset.id)
                        setNote(preset.note)
                      }}
                      className={`cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
                        isActive
                          ? 'border-[#111111] bg-[#111111] text-white'
                          : 'border-[#E4E4E7] bg-[#FAFAFA] text-[#52525B] hover:border-[#111111] hover:text-[#111111]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  )
                })}
              </div>

              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <input
                  type="text"
                  aria-label="1-line note to Sharique"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Write a quick 1-line note to Sharique..."
                  className="flex-1 rounded-full border border-[#E4E4E7] bg-[#FAFAFA] px-4 py-1.5 text-xs text-[#111111] placeholder:text-[#737373] focus:border-[#111111] focus:bg-white focus:outline-none"
                />

                <a
                  href={mailtoHref}
                  className="inline-flex shrink-0 items-center justify-center gap-1 rounded-full bg-[#111111] px-4 py-1.5 text-xs font-medium whitespace-nowrap text-white transition-colors hover:bg-black/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                >
                  <span>Dispatch</span>
                  <DiagonalArrowIcon />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
