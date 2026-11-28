import { useEffect, useRef, useState } from 'react'
import { COLD_EMAIL_TEMPLATES, type EmailTemplate } from '../data/templates'

export interface TemplatesModalProps {
  isOpen: boolean
  onClose: () => void
}

function formatTemplateText(subject: string, body: string): string {
  return `Subject: ${subject}\n\n${body}`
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

/**
 * Centered lightbox modal showcasing proven cold email templates with
 * click-to-zoom screenshot proof, editable monospace text drawer, and Copy CTA.
 */
export function TemplatesModal({ isOpen, onClose }: TemplatesModalProps) {
  const [drafts, setDrafts] = useState<Record<string, string>>(() =>
    Object.fromEntries(
      COLD_EMAIL_TEMPLATES.map((t) => [
        t.id,
        formatTemplateText(t.subject, t.body),
      ]),
    ),
  )
  const [openDrawers, setOpenDrawers] = useState<Record<string, boolean>>({})
  const [copiedIds, setCopiedIds] = useState<Record<string, boolean>>({})
  const [zoomedTemplate, setZoomedTemplate] = useState<EmailTemplate | null>(
    null,
  )
  const timersRef = useRef<Record<string, number>>({})

  useEffect(() => {
    if (!isOpen) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      if (zoomedTemplate) {
        setZoomedTemplate(null)
      } else {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, zoomedTemplate, onClose])

  useEffect(() => {
    const timers = timersRef.current
    return () => {
      Object.values(timers).forEach((id) => window.clearTimeout(id))
    }
  }, [])

  if (!isOpen) return null

  const handleCopyTemplate = async (template: EmailTemplate) => {
    const text =
      drafts[template.id] ?? formatTemplateText(template.subject, template.body)
    try {
      await copyTextToClipboard(text)
      setCopiedIds((prev) => ({ ...prev, [template.id]: true }))
      if (timersRef.current[template.id]) {
        window.clearTimeout(timersRef.current[template.id])
      }
      timersRef.current[template.id] = window.setTimeout(() => {
        setCopiedIds((prev) => ({ ...prev, [template.id]: false }))
        delete timersRef.current[template.id]
      }, 2000)
    } catch {
      // Clipboard blocked by browser permissions
    }
  }

  return (
    <>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="templates-modal-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose()
        }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/25 p-4 backdrop-blur-sm"
      >
        <div className="directory-scroll relative max-h-[88vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#D4D4D8] bg-white p-6 shadow-xl md:p-8">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <h2
                id="templates-modal-title"
                className="text-xl font-semibold tracking-tight text-[#111111]"
              >
                Proven Cold Email Templates
              </h2>
              <p className="mt-1 text-xs text-[#737373]">
                Real emails that got replies from founders. Click copy and swap
                the [brackets].
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close templates modal"
              className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#E4E4E7] bg-white text-base leading-none text-[#111111] transition-colors hover:border-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
            >
              ×
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {COLD_EMAIL_TEMPLATES.map((template) => {
              const isDrawerOpen = Boolean(openDrawers[template.id])
              const isCopied = Boolean(copiedIds[template.id])
              const currentText =
                drafts[template.id] ??
                formatTemplateText(template.subject, template.body)

              return (
                <article
                  key={template.id}
                  className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#D4D4D8] bg-white"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 border-b border-[#E4E4E7] bg-[#FAFAFA] px-4 py-3">
                      <h3 className="text-[13px] font-semibold text-[#111111]">
                        {template.title}
                      </h3>
                      <span className="inline-flex shrink-0 items-center rounded-full border border-[#E4E4E7] bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#52525B]">
                        {template.badge}
                      </span>
                    </div>

                    <div className="flex items-center justify-center border-b border-[#E4E4E7] bg-[#F4F4F5]/60 p-4">
                      <button
                        type="button"
                        onClick={() => setZoomedTemplate(template)}
                        aria-label={`Zoom ${template.title} screenshot`}
                        className="group relative cursor-zoom-in rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                      >
                        <img
                          src={template.image}
                          alt={`${template.title} — ${template.badge}`}
                          className="max-h-64 w-auto rounded-lg border border-[#E4E4E7] object-contain shadow-xs transition-transform duration-150 group-hover:scale-[1.01]"
                        />
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 p-4">
                    {isDrawerOpen ? (
                      <textarea
                        aria-label={`${template.title} text`}
                        value={currentText}
                        onChange={(e) =>
                          setDrafts((prev) => ({
                            ...prev,
                            [template.id]: e.target.value,
                          }))
                        }
                        rows={9}
                        className="directory-scroll w-full resize-y rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] p-3 font-mono text-[12px] leading-relaxed text-[#3F3F46] focus:border-[#111111] focus:outline-none"
                      />
                    ) : (
                      <div className="directory-scroll max-h-36 overflow-y-auto rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] p-3 font-mono text-[12px] leading-relaxed whitespace-pre-line text-[#3F3F46]">
                        {currentText}
                      </div>
                    )}

                    <div className="flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenDrawers((prev) => ({
                            ...prev,
                            [template.id]: !prev[template.id],
                          }))
                        }
                        className="cursor-pointer rounded-md px-2 py-1 text-xs font-medium text-[#52525B] transition-colors hover:bg-[#F4F4F5] hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                      >
                        {isDrawerOpen ? 'Done Editing' : 'View / Edit Text'}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleCopyTemplate(template)}
                        className="cursor-pointer rounded-full bg-[#111111] px-5 py-2 text-xs font-medium text-white transition-all hover:bg-black/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                      >
                        {isCopied ? 'Copied ✓' : 'Copy Template'}
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>

      {zoomedTemplate && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${zoomedTemplate.title} screenshot preview`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setZoomedTemplate(null)
          }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
        >
          <div className="relative max-h-[92vh] max-w-4xl">
            <button
              type="button"
              onClick={() => setZoomedTemplate(null)}
              aria-label="Close zoomed screenshot"
              className="absolute -top-3 -right-3 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#E4E4E7] bg-white text-base font-medium text-[#111111] shadow-md transition-colors hover:border-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              ×
            </button>
            <img
              src={zoomedTemplate.image}
              alt={`${zoomedTemplate.title} — ${zoomedTemplate.badge}`}
              className="max-h-[88vh] w-auto rounded-xl border border-white/20 object-contain shadow-2xl"
            />
          </div>
        </div>
      )}
    </>
  )
}
