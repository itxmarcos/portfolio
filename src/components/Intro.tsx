import { profile } from '../data/profile'

/**
 * The top of the home page: who this is, in three lines. It is kept short on
 * purpose, so the work starts on the first screen.
 */
export default function Intro() {
  return (
    <header className="intro">
      <p className="eyebrow">{profile.role}</p>
      <h1 className="intro__title">{profile.headline}</h1>
      <p className="intro__lead">{profile.lead}</p>
    </header>
  )
}
