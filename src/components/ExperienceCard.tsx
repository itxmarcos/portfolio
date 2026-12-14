import { Link } from 'react-router-dom'
import type { Experience } from '../data/profile'
import Art from './Art'

export default function ExperienceCard({ experience }: { experience: Experience }) {
  return (
    <article className="work-card">
      <div className="work-card__art">
        <Art variant={experience.art} />
      </div>
      <div className="work-card__body">
        <p className="kicker">
          {experience.company} · {experience.period}
        </p>
        <h3>{experience.title}</h3>
        <p className="work-card__summary">{experience.summary}</p>
        <ul className="tags">
          {experience.tags.map((tag) => (
            <li key={tag} className="tag">
              {tag}
            </li>
          ))}
        </ul>
        <div className="work-card__links">
          <Link className="text-link text-link--slide" to={`/${experience.slug}`}>
            Read More →
          </Link>
        </div>
      </div>
    </article>
  )
}
