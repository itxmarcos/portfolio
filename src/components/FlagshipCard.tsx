import { Link } from 'react-router-dom'
import type { Experience } from '../data/profile'
import { rolePath } from '../routes'
import Diagram from './Diagram'
import { Tag } from './ToolMark'

export default function FlagshipCard({ experience }: { experience: Experience }) {
  return (
    <article className="flagship">
      {experience.visuals?.card && (
        <Diagram id={experience.visuals.card} motion="lead" className="plate--flagship" />
      )}
      <div className="flagship__body">
        <div className="flagship__text">
          <p className="kicker">
            {experience.current ? 'Current role' : 'Featured role'} · {experience.company}
          </p>
          <h3>{experience.title}</h3>
          <p className="flagship__summary">{experience.summary}</p>
          <ul className="tags">
            {experience.tags.map((tag) => (
              <Tag key={tag} label={tag} />
            ))}
          </ul>
        </div>

        {experience.facts && (
          <dl className="facts">
            {experience.facts.map((fact) => (
              <div key={fact.label} className="fact">
                <dt>{fact.value}</dt>
                <dd>{fact.label}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="flagship__links">
          {/* Looks like the one on the other cards, but here it is the link itself:
              this card also holds the button that pauses the drawing. */}
          <Link className="text-link text-link--slide" to={rolePath(experience.slug)}>
            Read More<span className="sr-only"> about {experience.title}</span> <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  )
}
