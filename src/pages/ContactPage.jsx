import { useState } from 'react'
import confetti from 'canvas-confetti'
import { MagneticButton, TextDecode, VelocityTilt } from '../components/MotionPrimitives'

const EMAIL = 'kranthikumarss28@gmail.com'

export function ContactPage({ onCopy }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard?.writeText(EMAIL)
    setCopied(true)
    onCopy?.('Email copied to clipboard')
    try {
      confetti({
        particleCount: 55,
        spread: 65,
        origin: { y: 0.65 },
        colors: ['#3b82f6', '#6366f1', '#06b6d4', '#10b981']
      })
    } catch {}
    setTimeout(() => setCopied(false), 2200)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`
    setSent(true)
    setTimeout(() => setSent(false), 4500)
  }

  return (
    <div className="page-enter">
      <section className="page-hero-band">
        <span className="eyebrow">
          <TextDecode text="CONTACT / OPEN FOR ROLES" speed={22} />
        </span>
        <h1 className="page-title-rich">
          Let&apos;s build something <span className="aurora-text"><TextDecode text="extraordinary" speed={28} delay={120} /></span>.
        </h1>
        <p className="page-subtitle-rich">
          Open to Full Stack, AI Systems, and Data Platform engineering opportunities in Hyderabad, Bengaluru, or remote.
        </p>
      </section>

      <section className="band band-tight-top">
        <div className="contact-rich-grid">
          <VelocityTilt className="contact-info-card" accent="#3b82f6" maxDeg={3.5}>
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

          <form className="contact-form-rich" onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="c-name">Name</label>
              <input id="c-name" type="text" required placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="form-field">
              <label htmlFor="c-email">Email</label>
              <input id="c-email" type="email" required placeholder="you@company.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
            <div className="form-field">
              <label htmlFor="c-msg">Message</label>
              <textarea id="c-msg" rows={5} required placeholder="Tell me about the role, team, or project..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            </div>
            <div>
              <MagneticButton type="submit" className="btn-primary-glow">
                <span>{sent ? 'Opening Email Client…' : 'Send Message'}</span>
                <i className={sent ? 'fa-solid fa-check' : 'fa-solid fa-arrow-right'}></i>
              </MagneticButton>
            </div>
          </form>
        </div>
      </section>
    </div>
  )
}
