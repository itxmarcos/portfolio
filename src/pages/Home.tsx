import ContactForm from '../components/ContactForm'
import ExperienceCard from '../components/ExperienceCard'
import FlagshipCard from '../components/FlagshipCard'
import Intro from '../components/Intro'
import MoreTabs from '../components/MoreTabs'
import { experiences, profile } from '../data/profile'
import { usePageTitle } from '../hooks/usePageTitle'

export default function Home() {
  usePageTitle(`${profile.name} | ${profile.role}`)
  const [flagship, ...others] = experiences

  return (
    <>
      <Intro />

      <section id="experience" className="work">
        <h2 className="section-title">Experience</h2>
        <FlagshipCard experience={flagship} />
        <div className="card-grid">
          {others.map((experience) => (
            <ExperienceCard key={experience.slug} experience={experience} />
          ))}
        </div>
        <MoreTabs />
      </section>

      <section id="contact" className="contact">
        <h2 className="section-title section-title--gradient">Contact Me</h2>
        <ContactForm />
      </section>
    </>
  )
}
