import { useEffect, useRef } from 'react'
import { Route, Routes, useLocation, useNavigationType } from 'react-router-dom'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import ExperienceDetail from './pages/ExperienceDetail'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import { samePage } from './routes'

/** Which link was followed: its address, and which of the links with that address it was. */
interface FollowedLink {
  href: string
  index: number
}

const linksTo = (href: string) =>
  [...document.querySelectorAll<HTMLAnchorElement>('a[href]')].filter((link) => link.getAttribute('href') === href)

/** Moves keyboard and screen-reader focus without scrolling the page. */
function focusQuietly(element: HTMLElement | null | undefined) {
  if (!element) return
  // A heading or a section is not focusable by itself.
  if (!element.matches('a[href], button, input, textarea')) element.tabIndex = -1
  element.focus({ preventScroll: true })
}

/**
 * Puts the viewport and the focus in the right place after each navigation.
 *
 *  - A link to another page: jump to its hash target, or to the top, at once
 *    (a link such as "/#contact" should not animate across the whole home
 *    page), and move focus there, so a screen reader reads the new page and
 *    the next Tab starts from it.
 *  - A link within the page (the name in the top bar, "View Experience"):
 *    glide to its target or to the top when it is clicked with a pointer.
 *    From the keyboard, or with reduced motion, the page jumps.
 *  - Back and Forward: the browser restores the scroll position itself, at
 *    once. Focus goes back to the link that was followed from that page, so a
 *    keyboard user returns to where they were and not to the top.
 *
 * Gliding is switched on per click and never left on in the stylesheet: a
 * page-wide "scroll-behavior: smooth" also animates the browser's own scroll
 * restoration, so Back would crawl up the page to where the visitor had been.
 */
function ScrollManager() {
  const location = useLocation()
  const navigationType = useNavigationType()
  const current = useRef<{ key: string; pathname: string } | null>(null)
  const followed = useRef(new Map<string, FollowedLink>())
  // Whether the navigation now being handled began with a pointer click.
  const glide = useRef(false)

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href]') : null
      const href = link?.getAttribute('href')
      if (!link || !href || !current.current) return

      // Remember each link as it is followed, against the page it is on.
      followed.current.set(current.current.key, { href, index: linksTo(href).indexOf(link) })

      // A click made with the keyboard reports no click count.
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      glide.current = event.detail > 0 && !calm
      window.setTimeout(() => {
        glide.current = false
      }, 100)

      // A plain "#section" link is scrolled by the browser, which reads the
      // behaviour from the page at that moment.
      if (glide.current && href.startsWith('#')) {
        const root = document.documentElement
        root.style.scrollBehavior = 'smooth'
        window.setTimeout(() => {
          root.style.scrollBehavior = ''
        }, 100)
      }
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])

  useEffect(() => {
    const previous = current.current
    current.current = { key: location.key, pathname: location.pathname }

    if (!previous) {
      // First load. The browser looks for the "#section" before the app has
      // drawn it, so a link straight to a section would stay at the top.
      // After a reload it restores the old position itself; leave that alone.
      const arrival = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
      const target = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null
      if (target && arrival?.type === 'navigate') target.scrollIntoView({ behavior: 'instant' })
      return
    }

    const pageChanged = !samePage(previous.pathname, location.pathname)

    if (navigationType === 'POP') {
      // Also reached by a plain "#section" link, which the browser handles alone.
      if (!pageChanged) return
      const origin = followed.current.get(location.key)
      const link = origin ? linksTo(origin.href)[origin.index] : undefined
      focusQuietly(link ?? document.querySelector<HTMLElement>('main h1'))
      return
    }

    const target = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null
    const behavior: ScrollBehavior = !pageChanged && glide.current ? 'smooth' : 'instant'
    if (target) target.scrollIntoView({ behavior })
    else window.scrollTo({ top: 0, behavior })

    if (pageChanged) focusQuietly(target ?? document.querySelector<HTMLElement>('main h1'))
    else if (target) focusQuietly(target)
  }, [location, navigationType])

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
