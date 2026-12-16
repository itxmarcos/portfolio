import { profile } from '../data/profile'

/**
 * The top of the home page: who this is and two ways on. It is kept short on
 * purpose, so the work starts on the first screen.
 */
export default function Intro() {
  return (
    <header className="intro">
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
    </header>
  )
}
