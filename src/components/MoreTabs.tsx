import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { extras } from '../data/profile'

export default function MoreTabs() {
  const [activeIndex, setActiveIndex] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const baseId = useId()
  const active = extras[activeIndex]

  // Arrow keys move between tabs, as the ARIA tabs pattern expects.
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
    if (step === 0) return
    event.preventDefault()
    const next = (activeIndex + step + extras.length) % extras.length
    setActiveIndex(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <div className="more">
      <h3 className="more__title">Education and More</h3>
      <p className="more__subtitle">Degrees, certifications, languages and a few things outside the day job.</p>

      <div className="tablist" role="tablist" aria-label="Background" onKeyDown={handleKeyDown}>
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
            onClick={() => setActiveIndex(index)}
          >
            {group.label}
          </button>
        ))}
      </div>

      <div
        className="panel-grid"
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${active.id}`}
      >
        {active.cards.map((card) => (
          <article key={card.title} className="extra-card">
            <h4>{card.title}</h4>
            {card.meta && <p className="extra-card__meta">{card.meta}</p>}
            <ul>
              {card.lines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  )
}
