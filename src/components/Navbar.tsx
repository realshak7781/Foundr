export interface NavbarProps {
  /** Active view used to highlight the About link when on the About page */
  activePage?: 'home' | 'directory' | 'about'
  /** Optional callback invoked when the Foundr brand link is clicked */
  onBrandClick?: () => void
  /** Optional callback invoked when the Templates button is clicked */
  onTemplatesClick?: () => void
  /** Optional callback invoked when the About navigation link is clicked */
  onAboutClick?: () => void
}

/**
 * Floating glassmorphic top navigation bar styled after httpster.net
 * for Foundr, featuring the bold lightning brand mark, Templates modal trigger,
 * About link, and solid black Twitter link.
 */
export function Navbar({
  activePage = 'home',
  onBrandClick,
  onTemplatesClick,
  onAboutClick,
}: NavbarProps) {
  const isAboutActive = activePage === 'about'

  return (
    <nav className="httpster-nav" aria-label="Primary">
      <a
        className="httpster-nav-link httpster-nav-home px-3 font-bold tracking-tight text-[#111111] sm:px-6"
        href="/"
        onClick={(e) => {
          if (onBrandClick) {
            e.preventDefault()
            onBrandClick()
          }
        }}
      >
        <svg
          width="13"
          height="23"
          viewBox="0 0 13 23"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-[#111111]"
          aria-hidden="true"
        >
          <path
            d="M7.5 0.5L2 13.5H11L7.5 22.5"
            stroke="#111111"
            strokeWidth="2.25"
            strokeLinejoin="miter"
          />
        </svg>
        Foundr
      </a>

      <div className="httpster-nav-right">
        <span
          className="hidden h-[18px] w-[1px] shrink-0 bg-black/10 sm:inline-block"
          aria-hidden="true"
        />

        <button
          type="button"
          onClick={onTemplatesClick}
          className="httpster-nav-link px-3 text-[13px] font-semibold text-[#18181B] sm:px-5"
        >
          <span
            className="mr-2 inline-block h-[5px] w-[5px] shrink-0 rounded-full bg-[#7ED321]"
            aria-hidden="true"
          />
          Templates
        </button>

        <span
          className="mx-1 h-4 w-[1px] shrink-0 bg-black/15 sm:mx-1.5"
          aria-hidden="true"
        />

        <a
          className={`httpster-nav-link px-3 text-[13px] font-semibold sm:px-5 ${
            isAboutActive
              ? 'bg-black/[0.06] text-[#111111]'
              : 'text-[#18181B]'
          }`}
          href="#about"
          aria-current={isAboutActive ? 'page' : undefined}
          onClick={(e) => {
            if (onAboutClick) {
              e.preventDefault()
              onAboutClick()
            }
          }}
        >
          {isAboutActive && (
            <span
              className="mr-1.5 inline-block h-[5px] w-[5px] shrink-0 rounded-full bg-[#111111]"
              aria-hidden="true"
            />
          )}
          About
        </a>

        <span
          className="mx-1 h-4 w-[1px] shrink-0 bg-black/15 sm:mx-1.5"
          aria-hidden="true"
        />

        <a
          href="https://x.com/Sharique955"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Twitter"
          className="inline-flex items-center justify-center rounded-[20px] px-3 py-2 text-[#111111] transition-opacity hover:opacity-65 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#111111] sm:px-4"
        >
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
        </a>
      </div>
    </nav>
  )
}
