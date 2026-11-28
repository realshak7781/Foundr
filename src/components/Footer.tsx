/**
 * Minimalist editorial credit footer rendered directly on the #FFFFFF canvas.
 */
export function Footer() {
  return (
    <footer className="mx-auto w-full max-w-[1280px] shrink-0 px-4 py-5 sm:px-6">
      <p className="m-0 font-mono text-[12px] tracking-tight text-[#737373]">
        Designed, Built, and Backed by{' '}
        <a
          href="https://x.com/Sharique955"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center font-sans text-[13px] font-bold text-[#111111] underline decoration-[#111111]/30 decoration-2 underline-offset-4 transition-all hover:decoration-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
        >
          Sharique
          <svg
            width="11"
            height="11"
            viewBox="0 0 12 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="ml-0.5 inline-block shrink-0"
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
        </a>
      </p>
    </footer>
  )
}
