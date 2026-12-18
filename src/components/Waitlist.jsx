import { useState } from 'react'
import { content } from '../content'

const STORAGE_KEY = 'subscription-alarm-waitlist'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function readWaitlist() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return []

    const parsed = JSON.parse(saved)
    return Array.isArray(parsed)
      ? parsed.filter((item) => typeof item === 'string')
      : []
  } catch {
    return []
  }
}

export function Waitlist() {
  const [email, setEmail] = useState('')
  const [emails, setEmails] = useState(readWaitlist)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')
  const waitlist = content.waitlist

  const handleSubmit = (event) => {
    event.preventDefault()
    const normalizedEmail = email.trim().toLowerCase()

    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setMessage(waitlist.error)
      setMessageType('error')
      return
    }

    if (emails.includes(normalizedEmail)) {
      setMessage(waitlist.duplicate)
      setMessageType('error')
      return
    }

    const nextEmails = [...emails, normalizedEmail]

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextEmails))
      setEmails(nextEmails)
      setEmail('')
      setMessage(waitlist.done)
      setMessageType('done')
    } catch {
      setMessage(waitlist.error)
      setMessageType('error')
    }
  }

  const countText = waitlist.count.replace('{count}', String(emails.length))

  return (
    <section className="waitlist-section section" id={waitlist.id}>
      <div className="waitlist-card">
        <div className="waitlist-heading">
          <p className="eyebrow">{waitlist.eyebrow}</p>
          <h2>{waitlist.title}</h2>
          <p>{waitlist.description}</p>
        </div>
        <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
          <label htmlFor="waitlist-email">{waitlist.emailLabel}</label>
          <div className="waitlist-controls">
            <input
              id="waitlist-email"
              type="email"
              value={email}
              placeholder={waitlist.emailPlaceholder}
              onChange={(event) => setEmail(event.target.value)}
            />
            <button type="submit">{waitlist.button}</button>
          </div>
          <p className={`waitlist-message ${messageType}`} role="status" aria-live="polite">
            {message}
          </p>
          <p className="waitlist-count">{countText}</p>
        </form>
      </div>
    </section>
  )
}
