import { ArrowLeft } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import Art from '../components/Art'
import { experiences, profile, type BulletNode } from '../data/profile'
import { usePageTitle } from '../hooks/usePageTitle'
import NotFound from './NotFound'

function BulletList({ nodes }: { nodes: BulletNode[] }) {
  return (
    <ul>
      {nodes.map((node) => (
        <li key={node.text}>
          {node.text}
          {node.children && <BulletList nodes={node.children} />}
        </li>
      ))}
    </ul>
  )
}

export default function ExperienceDetail() {
  const { slug } = useParams()
  const experience = experiences.find((candidate) => candidate.slug === slug)
  usePageTitle(`${experience ? experience.title : 'Page not found'} | ${profile.name}`)

  if (!experience) return <NotFound />

  const meta = [
    { label: 'Area', value: experience.area },
    { label: 'Company', value: experience.company },
    { label: 'Location', value: experience.location },
    { label: 'Period', value: experience.period },
  ]

  return (
    <div className="detail">
      <header className="detail__bar">
        <Link className="back-link" to="/#experience">
          <ArrowLeft size={18} aria-hidden="true" />
          <span>Back to Experience</span>
        </Link>
        <p className="chip">{experience.current ? 'Current role' : 'Past role'}</p>
      </header>

      <h1 className="detail__title">{experience.title}</h1>

      <dl className="meta-grid">
        {meta.map((item) => (
          <div key={item.label} className="meta">
            <dt>{item.label}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
      </dl>

      <div className="detail__art">
        <Art variant={experience.art} />
      </div>

      <div className="detail__layout">
        <aside className="toc">
          <div className="toc__box">
            <h2>Contents</h2>
            <nav aria-label="Contents">
              <ul>
                {experience.sections.map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`}>{section.heading}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </aside>

        <article className="prose">
          <p className="prose__lead">{experience.summary}</p>
          {experience.sections.map((section) => (
            <section key={section.id} id={section.id}>
              <h2>{section.heading}</h2>
              <p>{section.intro}</p>
              {section.bullets && <BulletList nodes={section.bullets} />}
            </section>
          ))}
          <ul className="tags prose__tags">
            {experience.tags.map((tag) => (
              <li key={tag} className="tag">
                {tag}
              </li>
            ))}
          </ul>
        </article>
      </div>

      <footer className="detail__footer">
        <h2>Want to know more?</h2>
        <p>I am happy to go deeper into any of this work.</p>
        <Link className="btn btn--primary" to="/#contact">
          Contact Me
        </Link>
        <div className="detail__nav">
          <Link className="back-link back-link--large" to="/#experience">
            <ArrowLeft size={18} aria-hidden="true" />
            <span>Back to Experience</span>
          </Link>
        </div>
      </footer>
    </div>
  )
}
