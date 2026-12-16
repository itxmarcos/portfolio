import { ArrowLeft } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import Bookmarks from '../components/Bookmarks'
import Diagram from '../components/Diagram'
import Pictures from '../components/Pictures'
import { Tag } from '../components/ToolMark'
import { experiences, profile, type BulletNode } from '../data/profile'
import { useActiveSection } from '../hooks/useActiveSection'
import { usePage } from '../hooks/usePage'
import { rolePath } from '../routes'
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
  usePage(`${experience ? experience.title : 'Page not found'} | ${profile.name}`, experience && rolePath(experience.slug))

  // A list of contents with a single entry leads nowhere: a role with one
  // section goes without it.
  const sectionIds = experience ? experience.sections.map((section) => section.id) : []
  const hasContents = sectionIds.length > 1
  const reading = useActiveSection(hasContents ? sectionIds : [])

  if (!experience) return <NotFound />

  const { visuals } = experience
  // A short role can have a summary that is also its only section; say it once.
  const summaryRepeats = experience.sections.some((section) => section.intro === experience.summary)

  const meta = [
    { label: 'Area', value: experience.area },
    { label: 'Company', value: experience.company },
    { label: 'Location', value: experience.location },
    { label: 'Period', value: experience.period },
  ]

  return (
    <div className="detail">
      <div className="detail__bar">
        <Link className="back-link" to="/#experience">
          <ArrowLeft size={18} aria-hidden="true" />
          <span>Back to Experience</span>
        </Link>
        <p className="chip">{experience.current ? 'Current role' : 'Past role'}</p>
      </div>

      <h1 className="detail__title">{experience.title}</h1>
      {/* What the role was, in a paragraph, before the picture of it. */}
      {!summaryRepeats && <p className="detail__summary">{experience.summary}</p>}

      <dl className="meta-grid">
        {meta.map((item) => (
          <div key={item.label} className="meta">
            <dt>{item.label}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
      </dl>

      {visuals?.lead && <Diagram id={visuals.lead} motion="lead" className="plate--detail" />}

      <div className={hasContents ? 'detail__layout' : 'detail__layout detail__layout--single'}>
        {hasContents && (
          <aside className="toc">
            <div className="toc__box">
              <h2>Contents</h2>
              <nav aria-label="Contents">
                <ul>
                  {experience.sections.map((section) => (
                    <li key={section.id}>
                      {/* "location": the place within this page that is on screen. */}
                      <a href={`#${section.id}`} aria-current={reading === section.id ? 'location' : undefined}>
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>
        )}

        <article className="prose">
          {experience.sections.map((section) => (
            <section key={section.id} id={section.id}>
              <h2>{section.heading}</h2>
              <p>{section.intro}</p>
              {section.bullets && <BulletList nodes={section.bullets} />}
              {visuals?.sections?.[section.id] && (
                <Diagram id={visuals.sections[section.id]} className="plate--inline" />
              )}
              {section.pictures && <Pictures items={section.pictures} />}
              {section.bookmarks && <Bookmarks items={section.bookmarks} />}
            </section>
          ))}
          <ul className="tags prose__tags">
            {experience.tags.map((tag) => (
              <Tag key={tag} label={tag} eager />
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
