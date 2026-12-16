import { useEffect, useState } from 'react'

/**
 * Which of a page's sections the visitor is reading, for the contents list
 * to point at.
 *
 * It is the last section whose top has passed a line two fifths of the way
 * down the window: by then its heading is where the eye is. Before the first
 * section gets there, none is current. Give it no ids and it does nothing.
 */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null)
  // The list is rebuilt on every render; its content is what matters.
  const key = ids.join(' ')

  useEffect(() => {
    const sections = key ? key.split(' ') : []
    if (sections.length === 0) return

    let frame = 0

    const measure = () => {
      frame = 0
      const line = window.innerHeight * 0.4
      let current: string | null = null
      for (const id of sections) {
        const element = document.getElementById(id)
        if (element && element.getBoundingClientRect().top <= line) current = id
      }
      // At the very end of the page a short last section may never reach the line.
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      if (atEnd && window.scrollY > 0) current = sections[sections.length - 1]
      setActive(current)
    }

    // At most one measurement per frame, however many scroll events arrive.
    const schedule = () => {
      frame ||= requestAnimationFrame(measure)
    }

    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [key])

  return key ? active : null
}
