import { ChevronDown } from 'lucide-react'
import type { Project } from '../data/profile'
import BulletList from './BulletList'

/**
 * The projects of a role, one row each. Closed, a row says what the project
 * was and when; open, it lists the work done in it. A role with a dozen
 * projects can then be read in one screen before any of them is opened.
 */
export default function Projects({ items }: { items: Project[] }) {
  return (
    <div className="projects">
      {items.map((project) => (
        <details key={project.name} className="project">
          <summary>
            <span className="project__period">{project.period}</span>
            <h3>{project.name}</h3>
            <span className="project__about">{project.about}</span>
            <ChevronDown className="project__chevron" size={20} aria-hidden="true" />
          </summary>
          <BulletList nodes={project.bullets} />
        </details>
      ))}
    </div>
  )
}
