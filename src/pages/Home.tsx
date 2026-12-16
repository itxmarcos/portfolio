import Background from '../components/Background'
import ContactForm from '../components/ContactForm'
import ExperienceCard from '../components/ExperienceCard'
import FlagshipCard from '../components/FlagshipCard'
import Intro from '../components/Intro'
import MoreTabs from '../components/MoreTabs'
import { experiences, profile } from '../data/profile'
import { usePage } from '../hooks/usePage'
import { HOME_PATH } from '../routes'

/**
 * The home page, in the order a visitor needs it: who this is, the work,
 * what is behind it, and how to get in touch.
 *
 * Each section is named by its heading, so a screen reader lists the three of
 * them as places to jump to.
 */
export default function Home() {
  usePage(`${profile.name} | ${profile.role}`, HOME_PATH)
  const [flagship, ...others] = experiences

  return (
    <>
      <Intro />

      <section id="experience" className="work" aria-labelledby="experience-title">
        <h2 id="experience-title" className="section-title">
          Experience
        </h2>
        <FlagshipCard experience={flagship} />
        <div className="card-grid">
          {others.map((experience) => (
            <ExperienceCard key={experience.slug} experience={experience} />
          ))}
        </div>
      </section>

      <section id="background" className="background" aria-labelledby="background-title">
        <h2 id="background-title" className="section-title">
          Skills and Background
        </h2>
        <Background />
        <MoreTabs />
      </section>

      <section id="contact" className="contact" aria-labelledby="contact-title">
        <h2 id="contact-title" className="section-title">
          Contact Me
        </h2>
        <ContactForm />
      </section>
    </>
  )
}
