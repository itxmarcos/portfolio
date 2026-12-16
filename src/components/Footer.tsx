import { profile } from '../data/profile'

export default function Footer() {
  return (
    <footer className="site-footer">
      <p>
        © {new Date().getFullYear()} {profile.name}
      </p>
      <p className="site-footer__marks">
        Product names and logos are trademarks of their owners; they name tools I have worked with and imply no
        endorsement.{' '}
        <a href={`${import.meta.env.BASE_URL}assets/icons/icons-credits.json`}>Icon sources and licences</a>
      </p>
    </footer>
  )
}
