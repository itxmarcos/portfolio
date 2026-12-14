import type { FormEvent } from 'react'
import { profile } from '../data/profile'

/**
 * The site is static, so there is no server to post to. Submitting opens the
 * visitor's own mail client with the message already filled in.
 */
export default function ContactForm() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()

    const subject = encodeURIComponent(`Portfolio contact from ${name}`)
    const body = encodeURIComponent(`${message}\n\n${name}\n${email}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <form className="contact__form" onSubmit={handleSubmit}>
      <label className="visually-hidden" htmlFor="contact-name">
        Your name
      </label>
      <input
        id="contact-name"
        className="field"
        type="text"
        name="name"
        placeholder="Your Name"
        autoComplete="name"
        required
      />

      <label className="visually-hidden" htmlFor="contact-email">
        Your email
      </label>
      <input
        id="contact-email"
        className="field"
        type="email"
        name="email"
        placeholder="Your Email"
        autoComplete="email"
        required
      />

      <label className="visually-hidden" htmlFor="contact-message">
        Your message
      </label>
      <textarea id="contact-message" className="field" name="message" placeholder="Your Message" rows={5} required />

      <button className="contact__submit" type="submit">
        Send Message
      </button>

      <p className="contact__direct">
        Prefer direct email? <a href={`mailto:${profile.email}`}>{profile.email}</a>
      </p>
      <p className="contact__direct">
        Or call <a href={profile.phone.href}>{profile.phone.display}</a>
      </p>
    </form>
  )
}
