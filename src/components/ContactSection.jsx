import { useState } from 'react'
import confetti from 'canvas-confetti'
import { SpotlightCard } from './SpotlightCard'
import { SITE_LINKS } from '../config/env'

const EMAIL = SITE_LINKS.email

export function ContactSection({ onCopyEmail }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard?.writeText(EMAIL)
    setCopied(true)
    if (onCopyEmail) onCopyEmail()
    try {
      confetti({
        particleCount: 55,
        spread: 65,
        origin: { y: 0.72 },
        colors: ['#3b82f6', '#0ea5e9', '#06b6d4', '#10b981']
      })
    } catch {
      // Ignore if reduced motion / canvas blocked
    }
    setTimeout(() => setCopied(false), 2200)
  }

  return (
    <section id="contact" className="section-wrap contact-section">
      <div className="container">
        <SpotlightCard accent="#3b82f6" className="contact-hero-card animate-on-scroll">
          <div className="contact-aurora-mesh" aria-hidden="true" />
          <div className="contact-inner">
            <div className="hero-badge contact-status">
              <span className="status-beacon">
                <span className="beacon-ping"></span>
                <span className="beacon-core"></span>
              </span>
              <span>Available for Full Stack &amp; AI Engineering Roles</span>
            </div>

            <h2 className="contact-heading">
              Let&apos;s build something <span className="aurora-text">extraordinary</span> together.
            </h2>
            <p className="contact-desc">
              Open to conversations about AI systems, distributed data platforms, and craft-driven frontend engineering in Hyderabad, Bengaluru, or remote.
            </p>

            <div className="contact-cta-row">
              <a href={`mailto:${EMAIL}`} className="btn-primary-glow contact-primary-btn">
                <i className="fa-regular fa-envelope"></i>
                <span>Send an Email</span>
                <i className="fa-solid fa-arrow-right btn-arrow"></i>
              </a>
              <button type="button" className="btn-glass contact-copy-btn" onClick={handleCopy}>
                <i className={copied ? 'fa-solid fa-check' : 'fa-regular fa-copy'}></i>
                <span>{copied ? 'Email Copied!' : EMAIL}</span>
              </button>
              <a href={`tel:${SITE_LINKS.phoneHref}`} className="btn-glass">
                <i className="fa-solid fa-phone"></i>
                <span>{SITE_LINKS.phone}</span>
              </a>
            </div>

            <div className="social-row">
              <a
                href={SITE_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="social-chip"
              >
                <i className="fa-brands fa-github"></i>
                <span>GitHub (@Kranthii13)</span>
              </a>
              <a
                href={SITE_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="social-chip"
              >
                <i className="fa-brands fa-linkedin"></i>
                <span>LinkedIn</span>
              </a>
              <span className="social-chip social-loc">
                <i className="fa-solid fa-location-dot"></i>
                <span>Hyderabad, India</span>
              </span>
            </div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  )
}

export function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand-block">
          <div className="footer-brand-row">
            <span className="brand-monogram footer-monogram">KB</span>
            <span className="footer-name">Kranthi Bachali</span>
          </div>
          <p className="footer-sub">Full Stack Engineer • AI Systems &amp; Data Platforms • Hyderabad, India</p>
        </div>

        <div className="footer-right">
          <span className="footer-copy">© 2026 Kranthi Bachali • Crafted with React + Vite</span>
          <button
            type="button"
            className="back-to-top-btn"
            onClick={scrollTop}
            aria-label="Scroll back to top"
            title="Back to top"
          >
            <i className="fa-solid fa-arrow-up"></i>
          </button>
        </div>
      </div>
    </footer>
  )
}
