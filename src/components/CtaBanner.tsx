export interface CtaBannerProps {
  /** Optional callback invoked when the primary CTA button is clicked */
  onCtaClick?: () => void
  /** Semantic heading level (defaults to "h2"; use "h1" if standalone on page) */
  headingAs?: 'h1' | 'h2'
}

/**
 * Cloudy sky CTA banner with centered frosted white card,
 * updated headline, subcopy, and single centered primary pill CTA.
 */
export function CtaBanner({
  onCtaClick,
  headingAs = 'h2',
}: CtaBannerProps) {
  const Heading = headingAs

  return (
    <section
      aria-label="Founder outreach call to action"
      className="bg-white px-2 py-6 md:px-4 md:py-10"
    >
      <div
        className="mx-auto flex max-w-[1120px] flex-col items-center rounded-2xl px-6 py-16 text-center md:py-20"
        style={{
          backgroundImage: 'url("/images/clouds-bg.webp")',
          backgroundSize: 'cover',
          backgroundPosition: 'center center',
        }}
      >
        <div
          className="rounded-xl px-6 py-10 backdrop-blur-md md:px-12 md:py-14"
          style={{
            background:
              'linear-gradient(180deg, rgba(255, 255, 255, 0.80) 0%, rgba(255, 255, 255, 0.56) 100%)',
          }}
        >
          <Heading className="mx-auto max-w-[24ch] text-3xl leading-[1.15] font-medium tracking-[-0.03em] text-[#111111] md:text-4xl">
            Tradition Job Board are Dead. But Should we stop applying?
          </Heading>

          <p className="mt-4 text-sm leading-relaxed text-[#52525B]">
            Reach Founders directly.......
          </p>

          <div className="mt-8 flex items-center justify-center">
            <a
              href="#founder-emails"
              onClick={(e) => {
                if (onCtaClick) {
                  e.preventDefault()
                  onCtaClick()
                }
              }}
              className="inline-flex items-center justify-center rounded-full bg-[#111111] px-5 py-3 text-[13px] font-medium whitespace-nowrap text-white transition-all duration-150 hover:bg-[#27272A] hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] sm:px-7 sm:text-sm"
            >
              Shut up and show me the Founder emails
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
