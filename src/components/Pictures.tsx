import type { CSSProperties } from 'react'
import type { Picture } from '../data/profile'

const FIGURES_URL = `${import.meta.env.BASE_URL}assets/figures/`

/**
 * The pictures of a section in one row of equal height: each takes a share of
 * the width in proportion to its own shape. Every picture opens its larger
 * file, where the small print can be read.
 */
export default function Pictures({ items }: { items: Picture[] }) {
  // Pages are tall and narrow, so a phone lists them beside their captions
  // instead of stacking them one screen each.
  const pages = items.every((item) => item.ratio < 1)

  return (
    <div className={pages ? 'pictures pictures--pages' : 'pictures'}>
      {items.map(({ file, widths: [small, large], ratio, alt, label, caption }) => (
        <figure key={file} style={{ '--ratio': ratio } as CSSProperties}>
          <a href={`${FIGURES_URL}${file}-${large}.webp`} target="_blank" rel="noopener">
            <img
              src={`${FIGURES_URL}${file}-${small}.webp`}
              alt={alt}
              width={small}
              height={Math.round(small / ratio)}
              loading="lazy"
              decoding="async"
            />
            <span className="sr-only"> (opens a larger picture in a new tab)</span>
          </a>
          <figcaption>
            <strong>{label}.</strong> {caption}
          </figcaption>
        </figure>
      ))}
    </div>
  )
}
