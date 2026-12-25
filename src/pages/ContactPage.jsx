import { useState } from 'react'
import { VelocityTilt } from '../components/MotionPrimitives'
import {
  HoldToConfirmButton,
  spawnParticleBurst
} from '../components/InteractionKit'

import { SITE_LINKS } from '../config/env'

const EMAIL = SITE_LINKS.email
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function ContactPage({ onCopy }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [touched, setTouched] = useState({ name: false, email: false, message: false })
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState(false)

  const nameValid = form.name.trim().length >= 2
  const emailValid = EMAIL_RE.test(form.email.trim())
  const msgLen = form.message.trim().length
  const msgValid = msgLen >= 12
  const validCount = [nameValid, emailValid, msgValid].filter(Boolean).length
  const allValid = validCount === 3

  const handleCopy = (e) => {
    navigator.clipboard?.writeText(EMAIL)
    setCopied(true)
    onCopy?.('Email copied to clipboard')
    spawnParticleBurst(e.currentTarget, { count: 14, spread: 58 })
    setTimeout(() => setCopied(false), 2200)
  }

  const launchInquiry = () => {
    if (!allValid) return
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name.trim()}`)
    const body = encodeURIComponent(`${form.message.trim()}\n\n— ${form.name.trim()} (${form.email.trim()})`)
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`
    setSent(true)
    onCopy?.('Opening email client…')
    setTimeout(() => setSent(false), 4500)
  }

  return (
    <div className="page-enter">
      <section className="page-hero-band contact-hero-compact">
        <span className="eyebrow">CONTACT · OPEN FOR ROLES</span>
        <div className="contact-hero-row">
          <div>
            <h1 className="page-title-rich contact-page-title">
              Let&apos;s build something <span className="aurora-text">extraordinary</span>.
            </h1>
            <p className="page-subtitle-rich contact-page-sub">
              Full Stack, AI Systems &amp; Data Platform engineering · Hyderabad, Bengaluru, or remote.
            </p>
          </div>
          <span className="bh-live-tag contact-avail-top">
            <span className="pulse-live" /> Immediate – 30 Days
          </span>
        </div>
      </section>

      <section className="band band-tight-top contact-band-compact">
        <div className="contact-rich-grid contact-grid-compact">
          {/* Compact Direct Info Card */}
          <VelocityTilt className="contact-info-card contact-info-compact" accent="var(--accent)" maxDeg={3}>
            <div className="c-info-head">
              <span className="mono-dim">DIRECT CHANNELS</span>
            </div>

            <div className="contact-row c-row-compact">
              <span className="c-row-icon" aria-hidden="true"><i className="fa-regular fa-envelope"></i></span>
              <div className="c-row-body">
                <span className="c-row-label">Email</span>
                <div className="contact-row-val c-row-val-compact">
                  <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                  <button type="button" className="mini-pill-btn" onClick={handleCopy}>
                    {copied ? 'Copied ✓' : 'Copy'}
                  </button>
                </div>
              </div>
            </div>

            <div className="contact-row c-row-compact">
              <span className="c-row-icon" aria-hidden="true"><i className="fa-solid fa-phone"></i></span>
              <div className="c-row-body">
                <span className="c-row-label">Phone</span>
                <div className="contact-row-val c-row-val-compact">
                  <a href={`tel:${SITE_LINKS.phoneHref}`}>{SITE_LINKS.phone}</a>
                </div>
              </div>
            </div>

            <div className="contact-row c-row-compact" style={{ borderBottom: 'none' }}>
              <span className="c-row-icon" aria-hidden="true"><i className="fa-solid fa-location-dot"></i></span>
              <div className="c-row-body">
                <span className="c-row-label">Location</span>
                <div className="contact-row-val c-row-val-compact">
                  <span>Hyderabad, India · Open to relocate / remote</span>
                </div>
              </div>
            </div>

            <div className="c-socials-compact">
              <a href={SITE_LINKS.github} target="_blank" rel="noopener noreferrer" className="social-chip c-social-btn">
                <i className="fa-brands fa-github"></i> GitHub
              </a>
              <a href={SITE_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="social-chip c-social-btn">
                <i className="fa-brands fa-linkedin"></i> LinkedIn
              </a>
              <a href={SITE_LINKS.resumePath} download="Kranthi_Bachali_Resume.pdf" className="social-chip c-social-btn">
                <i className="fa-solid fa-file-arrow-down"></i> Resume
              </a>
            </div>
          </VelocityTilt>

          {/* Compact Inquiry Form */}
          <form
            className="contact-form-rich contact-form-compact"
            onSubmit={(e) => {
              e.preventDefault()
              setTouched({ name: true, email: true, message: true })
            }}
          >
            <div className="c-form-head">
              <span className="c-form-title">Send a message</span>
              <span className={`c-ready-pill ${allValid ? 'is-ready' : ''}`}>
                {allValid ? (
                  <><i className="fa-solid fa-circle-check"></i> Ready</>
                ) : (
                  `${validCount} / 3 complete`
                )}
              </span>
            </div>

            <div className="c-fields-2col">
              <div className="form-field c-field-compact">
                <div className="field-head-row">
                  <label htmlFor="c-name">Name</label>
                  <span className={`field-status ${nameValid ? 'is-valid' : touched.name ? 'is-error' : 'is-idle'}`}>
                    {nameValid ? <i className="fa-solid fa-circle-check"></i> : touched.name ? 'Min 2' : 'Req'}
                  </span>
                </div>
                <input
                  id="c-name"
                  type="text"
                  required
                  placeholder="Your name"
                  className={nameValid ? 'is-valid' : touched.name ? 'is-error' : ''}
                  value={form.name}
                  onBlur={() => setTouched((t) => ({ ...t, name: true }))}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>

              <div className="form-field c-field-compact">
                <div className="field-head-row">
                  <label htmlFor="c-email">Email</label>
                  <span className={`field-status ${emailValid ? 'is-valid' : touched.email && form.email ? 'is-error' : 'is-idle'}`}>
                    {emailValid ? <i className="fa-solid fa-circle-check"></i> : touched.email && form.email ? 'Invalid' : 'Req'}
                  </span>
                </div>
                <input
                  id="c-email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  className={emailValid ? 'is-valid' : touched.email && form.email ? 'is-error' : ''}
                  value={form.email}
                  onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
            </div>

            <div className="form-field c-field-compact">
              <div className="field-head-row">
                <label htmlFor="c-msg">Message</label>
                <span className={`field-status ${msgValid ? 'is-valid' : touched.message && msgLen > 0 ? 'is-error' : 'is-idle'}`}>
                  {msgValid ? <><i className="fa-solid fa-circle-check"></i> {msgLen}</> : `${msgLen} / 12`}
                </span>
              </div>
              <textarea
                id="c-msg"
                rows={3}
                required
                placeholder="Tell me about the role, team, or project..."
                className={msgValid ? 'is-valid' : touched.message && msgLen > 0 ? 'is-error' : ''}
                value={form.message}
                onBlur={() => setTouched((t) => ({ ...t, message: true }))}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
              <div className="msg-meter" aria-hidden="true">
                <div
                  className={`msg-meter-fill ${msgValid ? 'is-ready' : ''}`}
                  style={{ width: `${Math.min(100, (msgLen / 12) * 100)}%` }}
                />
              </div>
            </div>

            <div className="c-form-actions">
              <HoldToConfirmButton
                label={allValid ? 'Hold to Send' : 'Complete fields to send'}
                holdingLabel="Keep holding…"
                doneLabel="Opening Email"
                duration={750}
                disabled={!allValid}
                icon="fa-solid fa-paper-plane"
                onConfirm={launchInquiry}
              />
              {allValid && !sent && (
                <span className="mono-dim" style={{ fontSize: 11 }}>Hold or press Space</span>
              )}
            </div>
          </form>
        </div>
      </section>
    </div>
  )
}
