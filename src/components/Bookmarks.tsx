import { ExternalLink } from 'lucide-react'
import type { Bookmark } from '../data/profile'

/** Pages elsewhere on the subject of a section, each one a card that is a link. */
export default function Bookmarks({ items }: { items: Bookmark[] }) {
  return (
    <div className="bookmarks">
      <h3>Related reading</h3>
      <ul>
        {items.map((item) => (
          <li key={item.href}>
            <a className="bookmark" href={item.href} hrefLang={item.lang} target="_blank" rel="noopener noreferrer">
              <span className="bookmark__title" lang={item.lang}>
                {item.title}
              </span>
              <span className="bookmark__note">{item.note}</span>
              <span className="bookmark__site">
                <ExternalLink size={14} aria-hidden="true" />
                {item.site}
                {item.lang === 'es' && ', in Spanish'}
                <span className="sr-only"> (opens in a new tab)</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
