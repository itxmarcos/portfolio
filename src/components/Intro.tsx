import { profile } from '../data/profile'

export default function Intro() {
  return (
    <section id="about" className="intro">
      <div className="intro__card">
        <p className="eyebrow">{profile.role}</p>
        <h1 className="intro__title">{profile.headline}</h1>
        <p className="intro__lead">{profile.lead}</p>
        <div className="intro__cta">
          <a className="btn btn--primary" href="#experience">
            View Experience
          </a>
          <a className="btn btn--ghost" href="#contact">
            Get in Touch
          </a>
        </div>

        <div className="highlight-grid">
          {profile.highlights.map((highlight) => (
            <article key={highlight.title} className="highlight">
              <h2>{highlight.title}</h2>
              <p>{highlight.text}</p>
            </article>
          ))}
        </div>

        <div className="intro__about">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="employers">
          <p className="eyebrow eyebrow--center">Where I've worked</p>
          <ul className="employers__grid">
            {profile.employers.map((employer) => (
              <li key={employer} className="employer">
                {employer}
              </li>
            ))}
          </ul>
        </div>

        <div className="skills-grid">
          {profile.skills.map((group, index) => (
            <div key={group.title} className="skills-card">
              <h2>{group.title}</h2>
              {group.items.map((item) => (
                <p key={item.label}>
                  <strong>{item.label}:</strong> {item.text}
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
        </div>
      </div>
    </section>
  )
}
