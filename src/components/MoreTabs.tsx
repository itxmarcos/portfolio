import { useId, useRef, useState, useSyncExternalStore, type KeyboardEvent } from 'react'
import { Link } from 'react-router-dom'
import { extras } from '../data/profile'
import { rolePath } from '../routes'

/**
 * Below this width the three tabs no longer fit on one row, so they stack.
 * The stylesheet does not repeat the number: it styles the orientation this
 * component sets (see ".tablist[aria-orientation]" in styles/experience.css),
 * so what is seen and what a screen reader is told are the same fact.
 */
const STACKED = '(max-width: 559px)'

function useStacked() {
  return useSyncExternalStore(
    (notify) => {
      const query = window.matchMedia(STACKED)
      query.addEventListener('change', notify)
      return () => query.removeEventListener('change', notify)
    },
    () => window.matchMedia(STACKED).matches,
  )
}

export default function MoreTabs() {
  const [activeIndex, setActiveIndex] = useState(0)
  // How the last tab was chosen. A panel chosen with the pointer fades in;
  // one chosen with the keys appears at once (see styles/motion.css).
  const [swap, setSwap] = useState<'pointer' | 'keys'>('keys')
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const baseId = useId()
  const stacked = useStacked()
  const active = extras[activeIndex]

  // The arrow keys follow the direction the tabs run in, as the ARIA tabs
  // pattern expects: Left and Right along a row, Up and Down along a stack.
  // The other pair is left alone, so it still scrolls the page.
  const [previousKey, nextKey] = stacked ? ['ArrowUp', 'ArrowDown'] : ['ArrowLeft', 'ArrowRight']

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    let next: number
    if (event.key === nextKey) next = (activeIndex + 1) % extras.length
    else if (event.key === previousKey) next = (activeIndex - 1 + extras.length) % extras.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = extras.length - 1
    else return
    event.preventDefault()
    setSwap('keys')
    setActiveIndex(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <div className="more">
      <h3 className="more__title">Education and More</h3>
      <p className="more__subtitle">Degrees, certifications, languages and a few things outside the day job.</p>

      <div
        className="tablist"
        role="tablist"
        aria-label="Education and more"
        aria-orientation={stacked ? 'vertical' : 'horizontal'}
        onKeyDown={handleKeyDown}
      >
        {extras.map((group, index) => (
          <button
            key={group.id}
            ref={(element) => {
              tabRefs.current[index] = element
            }}
            type="button"
            role="tab"
            className="tab"
            id={`${baseId}-tab-${group.id}`}
            aria-selected={index === activeIndex}
            aria-controls={`${baseId}-panel`}
            tabIndex={index === activeIndex ? 0 : -1}
            onClick={() => {
              setSwap('pointer')
              setActiveIndex(index)
            }}
          >
            {group.label}
          </button>
        ))}
      </div>

      <div
        // A new element per tab, so the entry transition runs for each one.
        key={active.id}
        className="panel-grid"
        data-swap={swap}
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${active.id}`}
        tabIndex={0}
      >
        {active.cards.map((card) => (
          <article key={card.title} className="extra-card">
            <h4>{card.title}</h4>
            {card.meta && <p className="extra-card__meta">{card.meta}</p>}
            <ul>
              {card.lines.map((line) =>
                typeof line === 'string' ? (
                  <li key={line}>{line}</li>
                ) : (
                  <li key={line.href}>
                    {line.lead}
                    <a href={line.href} target="_blank" rel="noopener noreferrer">
                      {line.label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                    .
                  </li>
                ),
              )}
            </ul>
            {card.more && (
              <Link
                className="btn btn--ghost btn--sm extra-card__more"
                to={`${rolePath(card.more.slug)}#${card.more.section}`}
              >
                {card.more.label}
              </Link>
            )}
          </article>
        ))}
      </div>
    </div>
  )
}
