import { useMemo, useState } from 'react'
import { VelocityTilt } from '../components/MotionPrimitives'
import {
  ConnectedProgress,
  HoldToConfirmButton,
  spawnParticleBurst
} from '../components/InteractionKit'

const EMAIL = 'kranthikumarss28@gmail.com'
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function ContactPage({ onCopy }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [touched, setTouched] = useState({ name: false, email: false, message: false })
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState(false)

  // 04. Real-time validation state
  const nameValid = form.name.trim().length >= 2
  const emailValid = EMAIL_RE.test(form.email.trim())
  const msgLen = form.message.trim().length
  const msgValid = msgLen >= 12
  const allValid = nameValid && emailValid && msgValid

  const readyStep = useMemo(() => {
    if (sent) return 3
    if (allValid) return 3
    if (nameValid && emailValid) return 2
    if (nameValid) return 1
    return 0
  }, [allValid, emailValid, nameValid, sent])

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
      <section className="page-hero-band">
        <span className="eyebrow">CONTACT / OPEN FOR ROLES</span>
        <h1 className="page-title-rich">
          Let&apos;s build something <span className="aurora-text">extraordinary</span>.
        </h1>
        <p className="page-subtitle-rich">
          Open to Full Stack, AI Systems, and Data Platform engineering opportunities in Hyderabad, Bengaluru, or remote.
        </p>
      </section>

      <section className="band band-tight-top">
        <div className="contact-rich-grid">
          <VelocityTilt className="contact-info-card" accent="var(--accent)" maxDeg={3.5}>
            <div className="contact-row">
              <span className="mono-dim">DIRECT EMAIL</span>
              <div className="contact-row-val">
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                <button type="button" className="mini-pill-btn" onClick={handleCopy}>
                  {copied ? 'Copied ✓' : 'Copy'}
                </button>
              </div>
            </div>
            <div className="contact-row">
              <span className="mono-dim">PHONE</span>
              <div className="contact-row-val">
                <a href="tel:+916304273921">+91 6304273921</a>
              </div>
            </div>
            <div className="contact-row">
              <span className="mono-dim">LOCATION</span>
              <div className="contact-row-val">Hyderabad, India • Open to Relocation / Remote</div>
            </div>
            <div className="contact-row">
              <span className="mono-dim">AVAILABILITY</span>
              <div className="contact-row-val">
                <span className="bh-live-tag"><span className="pulse-live" /> Immediate to 30 Days</span>
              </div>
            </div>
            <div className="contact-row" style={{ borderBottom: 'none', paddingBottom: 0 }}>
              <span className="mono-dim">SOCIALS</span>
              <div className="social-row">
                <a href="https://github.com/Kranthii13" target="_blank" rel="noopener noreferrer" className="social-chip">
                  <i className="fa-brands fa-github"></i> GitHub
                </a>
                <a href="https://linkedin.com/in/kranthi-bachali13" target="_blank" rel="noopener noreferrer" className="social-chip">
                  <i className="fa-brands fa-linkedin"></i> LinkedIn
                </a>
              </div>
            </div>
          </VelocityTilt>

          <form
            className="contact-form-rich"
            onSubmit={(e) => {
              e.preventDefault()
              setTouched({ name: true, email: true, message: true })
            }}
          >
            {/* 02. Connected Progress Indicator for inquiry readiness */}
            <ConnectedProgress
              steps={[
                { id: 'name', label: 'Name' },
                { id: 'email', label: 'Email' },
                { id: 'message', label: 'Message' },
                { id: 'ready', label: 'Ready' }
              ]}
              activeIndex={readyStep}
              ariaLabel="Inquiry readiness"
            />

            {/* Name */}
            <div className="form-field">
              <div className="field-head-row">
                <label htmlFor="c-name">Name</label>
                <span className={`field-status ${nameValid ? 'is-valid' : touched.name ? 'is-error' : 'is-idle'}`}>
                  {nameValid ? (
                    <><i className="fa-solid fa-circle-check"></i> Looks good</>
                  ) : touched.name ? (
                    <><i className="fa-solid fa-circle-exclamation"></i> Min 2 characters</>
                  ) : (
                    'Required'
                  )}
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

            {/* Email */}
            <div className="form-field">
              <div className="field-head-row">
                <label htmlFor="c-email">Email</label>
                <span className={`field-status ${emailValid ? 'is-valid' : touched.email && form.email ? 'is-error' : 'is-idle'}`}>
                  {emailValid ? (
                    <><i className="fa-solid fa-circle-check"></i> Valid email</>
                  ) : touched.email && form.email ? (
                    <><i className="fa-solid fa-circle-exclamation"></i> Enter a valid address</>
                  ) : (
                    'Required'
                  )}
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

            {/* Message + live length meter */}
            <div className="form-field">
              <div className="field-head-row">
                <label htmlFor="c-msg">Message</label>
                <span className={`field-status ${msgValid ? 'is-valid' : touched.message && msgLen > 0 ? 'is-error' : 'is-idle'}`}>
                  {msgValid ? (
                    <><i className="fa-solid fa-circle-check"></i> {msgLen} chars</>
                  ) : (
                    `${msgLen} / 12 min`
                  )}
                </span>
              </div>
              <textarea
                id="c-msg"
                rows={4}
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

            {/* 07. Hold-to-Confirm Submit */}
            <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
              <HoldToConfirmButton
                label={allValid ? 'Hold to Send Inquiry' : 'Complete fields to send'}
                holdingLabel="Keep holding to send…"
                doneLabel="Launching Email Client"
                duration={900}
                disabled={!allValid}
                icon="fa-solid fa-paper-plane"
                onConfirm={launchInquiry}
              />
              {allValid && !sent && (
                <span className="mono-dim">Press &amp; hold (or hold Space)</span>
              )}
            </div>
          </form>
        </div>
      </section>
    </div>
  )
}
