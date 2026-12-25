import { SITE_LINKS } from '../config/env'

export function Footer({ navigate, onEnterDomain, onOpenPortal }) {
  return (
    <footer className="rich-footer">
      <div className="footer-grid-full">
        <div className="footer-col-brand">
          <div className="footer-brand-line">
            <span className="brand-monogram footer-monogram">KB</span>
            <span>Kranthi Bachali</span>
          </div>
          <p className="footer-tagline">
            Software Engineer I @ GrowthAxl. Engineering intelligent AI systems, high-speed lakehouses, and fluid interactive web experiences from Hyderabad, India.
          </p>
        </div>

        <div className="footer-col-links">
          <span className="footer-label">Navigation</span>
          <button type="button" onClick={() => navigate('/')}>Overview</button>
          <button type="button" onClick={() => navigate('/work')}>Work</button>
          <button type="button" onClick={() => navigate('/experience')}>Experience</button>
          <button type="button" onClick={() => navigate('/capabilities')}>Capabilities</button>
          <button type="button" onClick={() => navigate('/contact')}>Contact</button>
        </div>

        <div className="footer-col-links">
          <span className="footer-label">Connect</span>
          <a href={SITE_LINKS.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <a href={SITE_LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          <a href={`mailto:${SITE_LINKS.email}`}>Email ↗</a>
          {onOpenPortal && <button type="button" onClick={onOpenPortal}>Interactive Lab ↗</button>}
          <button type="button" onClick={onEnterDomain}>Domain World ↗</button>
        </div>

        <div className="footer-col-meta">
          <span className="footer-label">Status</span>
          <p className="footer-status-line">
            <span className="pulse-live" /> Available — Immediate to 30 Days
          </p>
          <button
            type="button"
            className="back-top-pill"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            Back to top <i className="fa-solid fa-arrow-up"></i>
          </button>
        </div>
      </div>

      <div className="footer-bottom-bar">
        <span>© 2026 Kranthi Bachali • React + Vite</span>
        <span className="mono-dim">Press ⌘K for Command Palette • Palette &amp; dark/light switch in header</span>
      </div>
    </footer>
  )
}
