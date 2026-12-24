import { useEffect, useState } from 'react'
import {
  MagneticButton,
  TextDecode,
  ToggleSquash,
  VelocityTilt
} from './MotionPrimitives'
import { ProjectVisual } from './ProjectVisual'

// Swap these URLs anytime to point directly to your live deployed sites.
const LIFEFLOW_URL = 'https://github.com/Kranthii13/LifeFlow-FE'
const FINANCE_URL = 'https://github.com/Kranthii13/Finance-pro-dashboard'

const PORTAL_DESTINATIONS = [
  {
    id: 'portfolio',
    key: '1',
    kicker: 'About Me • Full Site',
    title: 'Explore My Portfolio',
    subtitle: 'Full Stack & AI Systems Engineer',
    desc: 'RAG pipelines, Trino + Iceberg lakehouses, GrowthAxl experience, skills, credentials & contact.',
    cta: 'Enter Portfolio',
    icon: 'fa-solid fa-compass',
    accent: '#3b82f6',
    gradient: 'linear-gradient(135deg, #2563eb 0%, #6366f1 100%)',
    visual: 'neural',
    badge: 'Recommended'
  },
  {
    id: 'lifeflow',
    key: '2',
    kicker: 'Separate Platform • External',
    title: 'LifeFlow',
    subtitle: 'Emergency Blood & Medical Dispatch',
    desc: 'Real-time donor proximity mapping, WebSocket dispatch alerts & hospital blood bank telemetry.',
    cta: 'Open LifeFlow',
    icon: 'fa-solid fa-heart-pulse',
    accent: '#f43f5e',
    gradient: 'linear-gradient(135deg, #f43f5e 0%, #fb923c 100%)',
    visual: 'dispatch',
    badge: 'External Site',
    externalUrl: LIFEFLOW_URL
  },
  {
    id: 'domain',
    key: '3',
    kicker: 'Hidden Experience • Playable',
    title: 'Domain Expansion',
    subtitle: 'Explorable Multiverse World',
    desc: 'Break out of the portfolio UI completely into a real-time interactive anime realm & combat world.',
    cta: 'Expand Domain',
    icon: 'fa-solid fa-infinity',
    accent: '#a855f7',
    gradient: 'linear-gradient(135deg, #7c3aed 0%, #ec4899 100%)',
    visual: 'queue',
    badge: 'Interactive'
  },
  {
    id: 'systems',
    key: '4',
    kicker: 'Live Index • 8 Repositories',
    title: 'Systems & Finance Pro',
    subtitle: 'Draggable Architecture Board',
    desc: 'Jump straight into the interactive systems board — AI-Service, API Gateway, Ledger & Finance UI.',
    cta: 'Browse Systems',
    icon: 'fa-solid fa-cubes',
    accent: '#06b6d4',
    gradient: 'linear-gradient(135deg, #0891b2 0%, #3b82f6 100%)',
    visual: 'chart',
    badge: '8 Systems',
    secondaryUrl: FINANCE_URL,
    secondaryLabel: 'Finance Pro ↗'
  }
]

function useLiveClock() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const update = () => {
      try {
        setTime(
          new Intl.DateTimeFormat('en-IN', {
            timeZone: 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
          }).format(new Date())
        )
      } catch {
        setTime(new Date().toLocaleTimeString())
      }
    }
    update()
    const id = setInterval(update, 1000)
    return () => clearInterval(id)
  }, [])
  return time
}

export function WelcomePortal({
  isDark,
  onToggleThemeWipe,
  onChoose,
  onOpenPalette
}) {
  const [hoveredAccent, setHoveredAccent] = useState('#3b82f6')
  const [hoveredId, setHoveredId] = useState(null)
  const [exiting, setExiting] = useState(false)
  const [warpLabel, setWarpLabel] = useState('')
  const clock = useLiveClock()

  const triggerDestination = (dest) => {
    if (exiting) return
    if (dest.externalUrl) {
      window.open(dest.externalUrl, '_blank', 'noopener,noreferrer')
      return
    }
    setWarpLabel(dest.title)
    setHoveredAccent(dest.accent)
    setExiting(true)
    setTimeout(() => {
      onChoose(dest.id)
    }, 420)
  }

  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const tag = e.target?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return
      const match = PORTAL_DESTINATIONS.find((d) => d.key === e.key)
      if (match) {
        triggerDestination(match)
      } else if (e.key === 'Enter') {
        triggerDestination(PORTAL_DESTINATIONS[0])
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <div
      className={`welcome-portal ${exiting ? 'is-exiting' : ''}`}
      style={{ '--portal-tint': hoveredAccent }}
    >
      {/* Dynamic Hover-Reactive Aura */}
      <div className="portal-aura-shift" aria-hidden="true" />
      <div className="portal-ring-bg" aria-hidden="true" />

      {/* Top HUD */}
      <header className="portal-hud">
        <div className="portal-hud-left">
          <span className="brand-monogram">KB</span>
          <div className="portal-hud-meta">
            <span className="portal-hud-name">KRANTHI BACHALI</span>
            <span className="portal-hud-sub">
              <span className="pulse-live" /> HYDERABAD • {clock} IST
            </span>
          </div>
        </div>

        <div className="portal-hud-right">
          <button
            type="button"
            className="util-cmd-btn"
            onClick={onOpenPalette}
            title="Command Palette (⌘K)"
          >
            <i className="fa-solid fa-magnifying-glass"></i>
            <kbd>⌘K</kbd>
          </button>

          <ToggleSquash
            checked={isDark}
            onToggle={onToggleThemeWipe}
            ariaLabel={`Switch to ${isDark ? 'light' : 'dark'} theme`}
          />

          <MagneticButton
            className="portal-skip-btn"
            strength={0.22}
            onClick={() => triggerDestination(PORTAL_DESTINATIONS[0])}
          >
            <span>Skip</span>
            <i className="fa-solid fa-arrow-right"></i>
          </MagneticButton>
        </div>
      </header>

      {/* Main Center Stage */}
      <main className="portal-stage">
        <div className="portal-hero-copy">
          <div className="hero-pill-badge portal-pill">
            <span className="status-beacon">
              <span className="beacon-ping" />
              <span className="beacon-core" />
            </span>
            <TextDecode text="GATEWAY READY • CHOOSE YOUR DESTINATION" speed={20} delay={100} />
          </div>

          <h1 className="portal-title">
            Where would you <span className="aurora-text"><TextDecode text="like to go?" speed={32} delay={180} /></span>
          </h1>

          <p className="portal-subtitle">
            Step into my engineering portfolio, launch <strong>LifeFlow</strong>, explore the interactive <strong>Domain World</strong>, or jump straight to shipped systems.
          </p>
        </div>

        {/* 4 Interactive Portal Cards */}
        <div className="portal-grid">
          {PORTAL_DESTINATIONS.map((dest, idx) => (
            <VelocityTilt
              key={dest.id}
              accent={dest.accent}
              maxDeg={6.5}
              className={`portal-card ${hoveredId === dest.id ? 'is-focused' : ''} ${hoveredId && hoveredId !== dest.id ? 'is-receded' : ''}`}
              style={{ animationDelay: `${idx * 80}ms` }}
              onMouseEnter={() => {
                setHoveredAccent(dest.accent)
                setHoveredId(dest.id)
              }}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => triggerDestination(dest)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  triggerDestination(dest)
                }
              }}
            >
              <div className="portal-card-visual" style={{ background: dest.gradient }}>
                <div className="project-banner-noise" aria-hidden="true" />
                <ProjectVisual type={dest.visual} />
                <div className="portal-vis-top">
                  <span className="portal-key-chip">[{dest.key}]</span>
                  <span className="banner-badge">{dest.badge}</span>
                </div>
              </div>

              <div className="portal-card-body">
                <span className="portal-kicker" style={{ color: dest.accent }}>
                  <i className={dest.icon}></i> {dest.kicker}
                </span>
                <h2 className="portal-card-title">{dest.title}</h2>
                <p className="portal-card-sub">{dest.subtitle}</p>
                <p className="portal-card-desc">{dest.desc}</p>

                <div className="portal-card-foot">
                  <span className="portal-go-label" style={{ color: dest.accent }}>
                    <span>{dest.cta}</span>
                    <i className={dest.externalUrl ? 'fa-solid fa-arrow-up-right-from-square' : 'fa-solid fa-arrow-right'}></i>
                  </span>

                  {dest.secondaryUrl && (
                    <a
                      href={dest.secondaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="portal-secondary-link"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {dest.secondaryLabel}
                    </a>
                  )}
                </div>
              </div>
            </VelocityTilt>
          ))}
        </div>
      </main>

      {/* Bottom Hint Bar */}
      <footer className="portal-footer">
        <div className="portal-hints">
          <span><kbd>1</kbd> Portfolio</span>
          <span><kbd>2</kbd> LifeFlow</span>
          <span><kbd>3</kbd> Domain</span>
          <span><kbd>4</kbd> Systems</span>
          <span><kbd>⌘K</kbd> Palette</span>
        </div>
        <span className="mono-dim">Hover cards for velocity tilt • Toggle switch for radial wipe</span>
      </footer>

      {/* Warp Exit Overlay */}
      {exiting && (
        <div className="portal-warp-flash" aria-hidden="true">
          <div className="warp-badge">
            <span className="pulse-live" />
            <span>Entering {warpLabel}…</span>
          </div>
        </div>
      )}
    </div>
  )
}
