import { useEffect, useRef } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import ExperienceDetail from './pages/ExperienceDetail'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

/**
 * Puts the viewport in the right place after moving to another page: at the
 * hash target if the link named one, otherwise at the top.
 *
 * Anchor links within the same page are left to the browser, which scrolls
 * them smoothly. Jumping between pages is instant on purpose, so a link such
 * as "/#contact" does not animate across the whole home page.
 */
function ScrollManager() {
  const { pathname, hash } = useLocation()
  const previousPathname = useRef<string | null>(null)

  useEffect(() => {
    const pageChanged = previousPathname.current !== pathname
    previousPathname.current = pathname
    if (!pageChanged) return

    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
    if (target) {
      target.scrollIntoView({ behavior: 'instant' })
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [pathname, hash])

  return null
}

export default function App() {
  return (
    <div className="app">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ScrollManager />
      <Navbar />
      <main id="main" className="shell">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/:slug" element={<ExperienceDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
