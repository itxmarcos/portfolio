import { profile } from '../data/profile'
import { ToolMarks } from './ToolMark'

/**
 * Skills and the personal introduction, side by side as plain columns of
 * text. They are not cards: nothing here is an item to pick or to open.
 */
export default function Background() {
  return (
    <div className="background__columns">
      {profile.skills.map((group, index) => (
        <div key={group.title} className="background__column">
          <h3>{group.title}</h3>
          {group.items.map((item) => (
            <p key={item.label}>
              <strong>{item.label}:</strong> {item.text}
              {item.tools && <ToolMarks ids={item.tools} />}
            </p>
          ))}
          {index === profile.skills.length - 1 && (
            <p>
              <strong>GitHub:</strong>{' '}
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                {profile.githubLabel}
              </a>
            </p>
          )}
        </div>
      ))}

      <div className="background__column background__column--about">
        <h3>About me</h3>
        <img
          className="background__portrait"
          src={`${import.meta.env.BASE_URL}${profile.portrait.src}`}
          alt={`${profile.name}, in front of a stone wall.`}
          width={profile.portrait.width}
          height={profile.portrait.height}
          loading="lazy"
          decoding="async"
        />
        {profile.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </div>
  )
}
