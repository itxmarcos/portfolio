import { Link } from 'react-router-dom'
import type { Experience } from '../data/profile'
import { rolePath } from '../routes'
import Diagram from './Diagram'
import { Tag } from './ToolMark'

export default function ExperienceCard({ experience }: { experience: Experience }) {
  return (
    // "card" tells the diagram kit that the pointer anywhere on the card plays its drawing.
    <article className="work-card card">
      {experience.visuals?.card ? (
        <Diagram id={experience.visuals.card} className="plate--card" />
      ) : (
        // No system to draw for this role: a title block of the same height
        // keeps the row of cards aligned without inventing a picture.
        <div className="plate plate--title">
          <p className="plate__name">{experience.area}</p>
          <p className="plate__place">{experience.location}</p>
        </div>
      )}
      <div className="work-card__body">
        <p className="kicker">
          {experience.company} · {experience.period}
        </p>
        <h3>
          {/* The link's hit area is stretched over the whole card in CSS. */}
          <Link className="work-card__link" to={rolePath(experience.slug)}>
            {experience.title}
          </Link>
        </h3>
        <p className="work-card__summary">{experience.summary}</p>
        <ul className="tags">
          {experience.tags.map((tag) => (
            <Tag key={tag} label={tag} />
          ))}
        </ul>
        <div className="work-card__links">
          <span className="text-link text-link--slide" aria-hidden="true">
            Read More →
          </span>
        </div>
      </div>
    </article>
  )
}
