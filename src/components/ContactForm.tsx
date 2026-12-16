import { useState, type FormEvent } from 'react'
import { profile } from '../data/profile'

/**
 * The site is static, so there is no server to post to. The form writes an
 * email and hands it to the visitor's own mail app, where they send it.
 *
 * Everything around the form says so: the text above the fields, the name of
 * the button, and the line that appears once the draft has been handed over.
 */
export default function ContactForm() {
  const [handedOver, setHandedOver] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()

    const subject = encodeURIComponent(`Portfolio contact from ${name}`)
    const body = encodeURIComponent(`${message}\n\n${name}\n${email}`)
    setHandedOver(true)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <form className="contact__form" onSubmit={handleSubmit}>
      <p className="contact__how">
        This form writes the email for you. It opens a draft in your own mail app, addressed to me, with what you type
        here. Nothing is sent until you send it from there.
      </p>

      <div className="field-row">
        <label className="field-label" htmlFor="contact-name">
          Your name
        </label>
        <input id="contact-name" className="field" type="text" name="name" autoComplete="name" required />
      </div>

      <div className="field-row">
        <label className="field-label" htmlFor="contact-email">
          Your email
        </label>
        <input id="contact-email" className="field" type="email" name="email" autoComplete="email" required />
      </div>

      <div className="field-row">
        <label className="field-label" htmlFor="contact-message">
          Your message
        </label>
        <textarea id="contact-message" className="field" name="message" rows={5} required />
      </div>

      <button className="btn btn--primary contact__submit" type="submit">
        Open email draft
      </button>

      {/* Always in the page, so a screen reader announces the text when it arrives. */}
      <p className="contact__status" role="status">
        {handedOver && 'Your mail app should now show the draft. If nothing opened, write to the address below.'}
      </p>

      <p className="contact__direct">
        Prefer to write it yourself? <a href={`mailto:${profile.email}`}>{profile.email}</a>
      </p>
      <p className="contact__direct">
        Or call <a href={profile.phone.href}>{profile.phone.display}</a>
      </p>
    </form>
  )
}
