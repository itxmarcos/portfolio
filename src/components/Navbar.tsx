import { Mail, Moon, Phone, Sun } from 'lucide-react'
import { Link } from 'react-router-dom'
import { profile } from '../data/profile'
import { useTheme } from '../theme/ThemeContext'
import { GitHubIcon, LinkedInIcon } from './Icon'

export default function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const nextTheme = theme === 'dark' ? 'light' : 'dark'

  return (
    <nav className="topbar" aria-label="Primary">
      <Link to="/" className="topbar__name">
        {profile.name}
      </Link>
      <div className="topbar__actions">
        <button
          type="button"
          className="icon-btn icon-btn--toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${nextTheme} theme`}
        >
          {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
        </button>
        <a className="icon-btn" href={`mailto:${profile.email}`} aria-label="Send an email">
          <Mail size={20} aria-hidden="true" />
        </a>
        <a className="icon-btn icon-btn--wide-only" href={profile.phone.href} aria-label="Call by phone">
          <Phone size={20} aria-hidden="true" />
        </a>
        <a
          className="icon-btn"
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
        >
          <LinkedInIcon />
        </a>
        <a
          className="icon-btn"
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
        >
          <GitHubIcon />
        </a>
      </div>
    </nav>
  )
}
