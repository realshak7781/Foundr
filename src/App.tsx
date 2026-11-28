import { useEffect, useState } from 'react'
import { Navbar } from './components/Navbar'
import { CtaBanner } from './components/CtaBanner'
import { Footer } from './components/Footer'
import { TemplatesModal } from './components/TemplatesModal'
import { Directory } from './pages/Directory'

type PageView = 'home' | 'directory'

function getInitialView(): PageView {
  if (typeof window !== 'undefined' && window.location.hash === '#directory') {
    return 'directory'
  }
  return 'home'
}

/**
 * Renders the solid #FFFFFF canvas with the pinned glassmorphic Foundr Navbar,
 * global TemplatesModal overlay, and switches cleanly between CtaBanner and Directory.
 */
export default function App() {
  const [view, setView] = useState<PageView>(getInitialView)
  const [isTemplatesOpen, setIsTemplatesOpen] = useState(false)

  useEffect(() => {
    const syncFromHash = () => {
      setView(window.location.hash === '#directory' ? 'directory' : 'home')
    }
    window.addEventListener('hashchange', syncFromHash)
    return () => window.removeEventListener('hashchange', syncFromHash)
  }, [])

  const navigateTo = (nextView: PageView) => {
    setView(nextView)
    window.location.hash = nextView === 'directory' ? '#directory' : '#top'
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  return (
    <div id="top" className="min-h-screen bg-white">
      <Navbar
        onBrandClick={() => navigateTo('home')}
        onTemplatesClick={() => setIsTemplatesOpen(true)}
      />

      <main id="main">
        {view === 'directory' ? (
          <Directory />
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
