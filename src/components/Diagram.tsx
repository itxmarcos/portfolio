import { useEffect, useRef, useState } from 'react'
import { diagrams, type DiagramId } from '../data/diagrams'
import { useTheme } from '../theme/ThemeContext'

/**
 * Draws one of the system diagrams in src/data/diagrams.ts.
 *
 * The drawing itself is done by the diagram kit in public/assets/diagrams
 * (taste-skill, MIT). It is loaded as a plain file at runtime, not bundled:
 * the kit stays unmodified and only pages that show a diagram download it.
 *
 * Nothing of the kit is fetched (its script, its stylesheet, the logos it
 * draws) until the diagram is about to scroll into view. Until then the
 * plate is an empty box of its final height (see styles/graphics.css), so
 * the page does not move when the drawing arrives, and it already carries
 * the diagram's text alternative.
 */

const KIT_URL = `${import.meta.env.BASE_URL}assets/diagrams/`

/** How far below (or above) the window a diagram starts to load. */
const APPROACH = '400px 0px'

interface DiagramInstance {
  destroy(): void
}

interface DiagramKit {
  mount(element: HTMLElement, spec: unknown): DiagramInstance
}

let kit: Promise<DiagramKit> | undefined

function loadKit(): Promise<DiagramKit> {
  kit ??= import(/* @vite-ignore */ `${KIT_URL}diagram.js`).then((module) => module.default as DiagramKit)
  return kit
}

/**
 * Lead diagrams the visitor has already watched since the page loaded. Coming
 * back to a page, or changing the theme, draws them again; they should not
 * perform again each time.
 */
const watched = new Set<string>()

interface DiagramProps {
  id: DiagramId
  /**
   * "lead": the light runs through the diagram twice the first time it comes
   * on screen, then rests. "quiet": it stays still and plays only while the
   * pointer or keyboard focus is on its card.
   * One lead per screen is the limit; everything else is quiet.
   */
  motion?: 'lead' | 'quiet'
  className?: string
}

export default function Diagram({ id, motion = 'quiet', className = '' }: DiagramProps) {
  const host = useRef<HTMLDivElement>(null)
  const { theme } = useTheme()
  const spec = diagrams[id]
  const [near, setNear] = useState(false)

  // Wait for the plate to come close to the window; once it has, it stays loaded.
  useEffect(() => {
    const element = host.current
    if (!element || near) return

    const approach = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setNear(true)
      },
      { rootMargin: APPROACH },
    )
    approach.observe(element)
    return () => approach.disconnect()
  }, [near])

  // The kit reads the colours around it once, when it mounts, so a theme
  // change has to draw the diagram again.
  useEffect(() => {
    const element = host.current
    if (!element || !near) return

    const key = `${id} ${className}`
    const plays = motion === 'lead' && !watched.has(key)

    // The kit reads these two attributes when it mounts.
    if (plays) {
      element.dataset.uiCycles = '2'
      delete element.dataset.dgStill
    } else {
      element.dataset.dgStill = ''
      delete element.dataset.uiCycles
    }

    let instance: DiagramInstance | undefined
    let cancelled = false

    loadKit()
      .then((loaded) => {
        if (cancelled) return
        // The kit annotates the spec it is given; hand it a copy.
        instance = loaded.mount(element, structuredClone(spec))
      })
      .catch((error: unknown) => {
        // The text alternative on the element stays in place, so the page
        // still says what the diagram would have shown.
        console.error('The diagram could not be drawn.', error)
      })

    // It counts as watched once it has been on screen.
    const seen = new IntersectionObserver(
      (entries) => {
        if (plays && entries.some((entry) => entry.isIntersecting)) watched.add(key)
      },
      { threshold: 0.12 },
    )
    seen.observe(element)

    // The kit starts a quiet diagram when keyboard focus enters its card, but
    // only a leaving pointer stops it. Tell it when focus has left as well.
    const card = element.closest('.card')
    const rest = (event: Event) => {
      const next = (event as FocusEvent).relatedTarget
      if (!(next instanceof Node) || !card?.contains(next)) card?.dispatchEvent(new PointerEvent('pointerleave'))
    }
    card?.addEventListener('focusout', rest)

    return () => {
      cancelled = true
      seen.disconnect()
      card?.removeEventListener('focusout', rest)
      instance?.destroy()
    }
  }, [id, className, motion, near, spec, theme])

  // A one-row diagram says so in its data, so its plate can hold the low
  // height from the first paint instead of shrinking when the kit arrives.
  const shape = spec.row ? 'plate--row' : ''

  return (
    <div className={`panel plate ${className} ${shape}`.trim()}>
      {near && <link rel="stylesheet" href={`${KIT_URL}diagram.css`} precedence="default" />}
      <div ref={host} className="dg" role="img" aria-label={spec.alt} />
    </div>
  )
}
