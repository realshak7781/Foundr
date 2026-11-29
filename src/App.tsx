import { useEffect, useState } from 'react'
import { Navbar } from './components/Navbar'
import { CtaBanner } from './components/CtaBanner'
import { Footer } from './components/Footer'
import { TemplatesModal } from './components/TemplatesModal'
import { Directory } from './pages/Directory'
import { About } from './pages/About'

type PageView = 'home' | 'directory' | 'about'

function resolveViewFromLocation(): PageView {
  if (typeof window === 'undefined') return 'home'
  const hash = window.location.hash.toLowerCase()
  const pathname = window.location.pathname.toLowerCase()
  if (hash === '#directory' || pathname === '/directory') return 'directory'
  if (hash === '#about' || pathname === '/about') return 'about'
  return 'home'
}

/**
 * Renders the solid #FFFFFF canvas with the pinned glassmorphic Foundr Navbar,
 * global TemplatesModal overlay, and client/hash routing for Home, Directory, and About.
 */
export default function App() {
  const [view, setView] = useState<PageView>(resolveViewFromLocation)
  const [isTemplatesOpen, setIsTemplatesOpen] = useState(false)

  useEffect(() => {
    const syncFromLocation = () => {
      setView(resolveViewFromLocation())
    }
    window.addEventListener('hashchange', syncFromLocation)
    window.addEventListener('popstate', syncFromLocation)
    return () => {
      window.removeEventListener('hashchange', syncFromLocation)
      window.removeEventListener('popstate', syncFromLocation)
    }
  }, [])

  const navigateTo = (nextView: PageView) => {
    setView(nextView)
    if (nextView === 'home') {
      window.history.pushState(null, '', '/')
    } else {
      window.location.hash = `#${nextView}`
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  return (
    <div id="top" className="min-h-screen bg-white">
      <Navbar
        activePage={view}
        onBrandClick={() => navigateTo('home')}
        onTemplatesClick={() => setIsTemplatesOpen(true)}
        onAboutClick={() => navigateTo('about')}
      />

      <main id="main">
        {view === 'directory' ? (
          <Directory />
        ) : view === 'about' ? (
          <div className="flex min-h-screen flex-col justify-between">
            <div className="flex flex-1 flex-col justify-center pt-[84px] pb-8">
              <About />
            </div>

            <Footer />
          </div>
        ) : (
          <div className="flex min-h-screen flex-col justify-between">
            <div className="flex flex-1 flex-col justify-center pt-[76px] pb-6">
              <CtaBanner
                headingAs="h1"
                onCtaClick={() => navigateTo('directory')}
              />
            </div>

            <Footer />
          </div>
        )}
      </main>

      <TemplatesModal
        isOpen={isTemplatesOpen}
        onClose={() => setIsTemplatesOpen(false)}
      />
    </div>
  )
}
