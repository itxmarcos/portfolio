import { Link } from 'react-router-dom'
import { profile, type Experience } from '../data/profile'
import Art from './Art'

export default function FlagshipCard({ experience }: { experience: Experience }) {
  const detailPath = `/${experience.slug}`

  return (
    <article className="flagship">
      <Link to={detailPath} className="flagship__media" aria-label={`Read more about ${experience.title}`}>
        <Art variant={experience.art} />
      </Link>
      <div className="flagship__body">
        <div className="flagship__text">
          <p className="kicker">
            {experience.current ? 'Current role' : 'Featured role'} · {experience.company}
          </p>
          <h3>{experience.title}</h3>
          <p className="flagship__summary">{experience.summary}</p>
          <ul className="tags">
            {experience.tags.map((tag) => (
              <li key={tag} className="tag">
                {tag}
              </li>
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
          <Link className="btn btn--primary btn--sm" to={detailPath}>
            Read the details
          </Link>
          <a className="text-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn →
          </a>
          <a className="text-link" href="#contact">
            Get in touch →
          </a>
        </div>
      </div>
    </article>
  )
}
