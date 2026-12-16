import { useState } from 'react'
import { tagTools, tools, type ToolId } from '../data/tools'

const ICONS_URL = `${import.meta.env.BASE_URL}assets/icons/`

interface ToolMarkProps {
  id: ToolId
  /** Height of the logo in CSS pixels; the plate around it adds its own padding. */
  size?: number
  /** Fetch the logo with the page instead of when it scrolls into view. */
  eager?: boolean
}

/**
 * A tool's real logo on a small white plate. The plate is white in both
 * themes because several marks are drawn in dark ink and would vanish on the
 * dark theme's surfaces.
 *
 * The logo is always next to the tool's name in text, so it carries no text
 * alternative of its own: no "alt" text and no "title" either, which some
 * screen readers read out as a second copy of the name beside it.
 *
 * If the file does not arrive, the plate goes too: the name on its own reads
 * fine, an empty box beside it looks broken.
 */
export function ToolMark({ id, size = 18, eager = false }: ToolMarkProps) {
  const [missing, setMissing] = useState(false)
  const tool: { name: string; file: string; ratio: number } = tools[id]
  // A wordmark is far wider than it is tall: cap its width and let the height follow.
  const width = Math.min(Math.round(size * tool.ratio), Math.round(size * 1.8))
  const height = Math.round(width / tool.ratio)

  if (missing) return null

  return (
    <span className="mark">
      <img
        src={`${ICONS_URL}${tool.file}`}
        alt=""
        width={width}
        height={height}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onError={() => setMissing(true)}
      />
    </span>
  )
}

/** A row of logos, for a line of text that names the same tools. */
export function ToolMarks({ ids }: { ids: ToolId[] }) {
  return (
    <span className="marks" aria-hidden="true">
      {ids.map((id) => (
        <ToolMark key={id} id={id} />
      ))}
    </span>
  )
}

/** A tag of a role; it carries the logo when the tag names a known tool. */
export function Tag({ label, eager }: { label: string; eager?: boolean }) {
  const tool = tagTools[label]

  return (
    <li className={tool ? 'tag tag--tool' : 'tag'}>
      {tool && <ToolMark id={tool} size={13} eager={eager} />}
      {label}
    </li>
  )
}
