import { useEffect, useState } from 'react'
import {
  MagneticButton,
  TextDecode,
  ToggleSquash,
  VelocityTilt
} from './MotionPrimitives'
import { ThemePicker } from './ThemePicker'
import {
  BeforeAfterHero,
  GravityHeadline,
  MagneticType,
  SplitFlapText
} from './wow/WowEffectsA'
import { ParticlePortrait } from './wow/WowEffectsB'
import { PROJECT_URLS } from '../config/env'
import './wow/WowEffects.css'

const LIFEFLOW_URL = PROJECT_URLS.lifeflow.demo || PROJECT_URLS.lifeflow.repo

const PORTAL_DESTINATIONS = [
  {
    id: 'portfolio',
    key: '1',
    tag: 'About Me',
    title: 'Portfolio',
    desc: 'Experience at GrowthAxl, RAG pipelines, lakehouse systems, skills & contact.',
    cta: 'Enter Portfolio',
    icon: 'fa-solid fa-compass',
    accent: '#3b82f6'
  },
  {
    id: 'lifeflow',
    key: '2',
    tag: 'GitHub Repository',
    title: 'LifeFlow',
    desc: 'Emergency blood & medical dispatch platform with real-time donor alerts.',
    cta: 'View Source',
    icon: 'fa-solid fa-heart-pulse',
    accent: '#f43f5e',
    externalUrl: LIFEFLOW_URL
  },
  {
    id: 'domain',
    key: '3',
    tag: 'Interactive Gallery',
    title: 'Domain World',
    desc: 'Cinematic multiverse showcase — One Piece, JJK, Naruto & Solo Leveling.',
    cta: 'Enter Gallery',
    icon: 'fa-solid fa-infinity',
    accent: '#0ea5e9'
  },
  {
    id: 'systems',
    key: '4',
    tag: '8 Repositories',
    title: 'Projects',
    desc: 'Browse AI-Service, API Gateway, Ledger & Finance Pro case studies.',
    cta: 'Browse Projects',
    icon: 'fa-solid fa-cubes',
    accent: '#06b6d4'
  }
]

const STACK_LAYERS = [
  { name: 'UI & Motion Layer', tech: 'React 18 • Canvas • Physics', color: '#38bdf8' },
  { name: 'API Gateway', tech: 'Node.js • JWT • Rate Limiter', color: '#0ea5e9' },
  { name: 'AI & RAG Engine', tech: 'FastAPI • LangChain • Vectors', color: '#06b6d4' },
  { name: 'Query Engine', tech: 'Trino • Apache Iceberg', color: '#10b981' }
]

export function WelcomePortal({
  isDark,
  theme,
  onSelectTheme,
  onToggleThemeWipe,
  onChoose
}) {
  const [exiting, setExiting] = useState(false)
  const [warpLabel, setWarpLabel] = useState('')
  const [exploded, setExploded] = useState(true)
  const [showLab, setShowLab] = useState(false)

  const go = (destOrId) => {
    const dest =
      typeof destOrId === 'string'
        ? PORTAL_DESTINATIONS.find((d) => d.id === destOrId) || PORTAL_DESTINATIONS[0]
        : destOrId
    if (exiting || !dest) return
    if (dest.externalUrl) {
      window.open(dest.externalUrl, '_blank', 'noopener,noreferrer')
      return
    }
    setWarpLabel(dest.title)
    setExiting(true)
    setTimeout(() => onChoose(dest.id), 340)
  }

  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (e.target?.tagName === 'INPUT' || e.target?.tagName === 'TEXTAREA') return
      const match = PORTAL_DESTINATIONS.find((d) => d.key === e.key)
      if (match) go(match)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <div className={`gw-root ${exiting ? 'is-exiting' : ''}`}>
      {/* Clean Minimal Top Bar */}
      <header className="gw-topbar">
        <div className="gw-brand">
          <span className="brand-monogram">KB</span>
          <span className="gw-brand-text">Kranthi Bachali</span>
        </div>

        <div className="gw-actions">
          <ThemePicker theme={theme} onSelect={onSelectTheme} />
          <ToggleSquash
            checked={isDark}
            onToggle={onToggleThemeWipe}
            ariaLabel={`Switch to ${isDark ? 'light' : 'dark'} theme`}
          />
          <MagneticButton
            as="a"
            href="/Kranthi_Bachali_Resume.pdf"
            download="Kranthi_Bachali_Resume.pdf"
            className="header-cta"
            strength={0.22}
          >
            <i className="fa-solid fa-file-arrow-down"></i>
            <span>Resume</span>
          </MagneticButton>
        </div>
      </header>

      {/* Main Clean Centered Welcome Stage */}
      <main className="gw-main">
        <section className="gw-hero">
          <div className="gw-badge">
            <span className="status-beacon">
              <span className="beacon-ping" />
              <span className="beacon-core" />
            </span>
            <TextDecode text="WELCOME • CHOOSE A DESTINATION" speed={22} />
          </div>

          <h1 className="gw-title">
            Where would you like to go?
          </h1>

          <div className="gw-flap-row" aria-label="Destination cycling board">
            <SplitFlapText
              words={['PORTFOLIO', 'LIFEFLOW', 'DOMAIN', 'PROJECTS']}
              length={9}
              intervalMs={2400}
            />
          </div>

          <p className="gw-subtitle">
            Pick a card below (or press keys <kbd>1</kbd>–<kbd>4</kbd>) to jump straight in.
          </p>
        </section>

        {/* 4 Equal, Properly Aligned Portal Cards */}
        <section className="gw-grid" aria-label="Destinations">
          {PORTAL_DESTINATIONS.map((dest) => (
            <VelocityTilt
              key={dest.id}
              accent={dest.accent}
              maxDeg={5.5}
              className="gw-card"
              onClick={() => go(dest)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  go(dest)
                }
              }}
            >
              <div className="gw-card-top">
                <span
                  className="gw-icon"
                  style={{ color: dest.accent, background: `${dest.accent}1f` }}
                >
                  <i className={dest.icon}></i>
                </span>
                <span className="gw-key">{dest.key}</span>
              </div>

              <span className="gw-card-tag" style={{ color: dest.accent }}>
                {dest.tag}
              </span>
              <h2 className="gw-card-title">{dest.title}</h2>
              <p className="gw-card-desc">{dest.desc}</p>

              <div className="gw-card-foot" style={{ color: dest.accent }}>
                <span>{dest.cta}</span>
                <i className={dest.externalUrl ? 'fa-solid fa-arrow-up-right-from-square' : 'fa-solid fa-arrow-right'}></i>
              </div>
            </VelocityTilt>
          ))}
        </section>

        {/* Clean Toggleable Interactive Playground */}
        <section className="gw-lab-toggle-wrap">
          <button
            type="button"
            className="btn-glass gw-lab-toggle"
            onClick={() => setShowLab((s) => !s)}
          >
            <i className={showLab ? 'fa-solid fa-chevron-up' : 'fa-solid fa-wand-magic-sparkles'}></i>
            <span>{showLab ? 'Hide Interactive Lab' : 'Try Interactive Effects Lab'}</span>
          </button>
        </section>

        {showLab && (
          <section className="gw-lab-section">
            <div className="gw-lab-header">
              <h2>Interactive UI Lab</h2>
              <p>Play with magnetic type, 3D particles, exploded layers, gravity physics &amp; before/after wipe.</p>
            </div>

            <div className="gw-lab-grid">
              {/* Particle Portrait */}
              <div className="gw-lab-card">
                <ParticlePortrait />
              </div>

              {/* Exploded Stack */}
              <div className="gw-lab-card gw-exploded-card">
                <div className="gw-lab-card-head">
                  <div>
                    <span className="wow-tag">EXPLODED VIEW</span>
                    <h3>System Architecture Layers</h3>
                  </div>
                  <button
                    type="button"
                    className="mini-pill-btn"
                    onClick={() => setExploded((v) => !v)}
                  >
                    {exploded ? 'Snap Together' : 'Explode'}
                  </button>
                </div>
                <div className="gw-stack-stage">
                  {STACK_LAYERS.map((layer, idx) => {
                    const mid = idx - (STACK_LAYERS.length - 1) / 2
                    const yShift = exploded ? mid * 58 : mid * 8
                    return (
                      <div
                        key={layer.name}
                        className="gw-stack-layer"
                        style={{
                          '--layer-c': layer.color,
                          transform: `translate3d(0, ${yShift}px, 0) scale(${exploded ? 1 : 0.96 + idx * 0.01})`
                        }}
                      >
                        <span className="gsl-num">0{idx + 1}</span>
                        <span className="gsl-name">{layer.name}</span>
                        <span className="gsl-tech">{layer.tech}</span>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Magnetic Type */}
              <div className="gw-lab-card gw-magnetic-card">
                <span className="wow-tag">MAGNETIC TYPE</span>
                <p className="gw-lab-note">Move your cursor over the letters — they push away and spring back.</p>
                <div className="gw-magnetic-display">
                  <MagneticType text="KRANTHI" radius={110} strength={26} />
                </div>
              </div>

              {/* Gravity Headline */}
              <div className="gw-lab-card gw-grav-card">
                <GravityHeadline />
              </div>
            </div>

            {/* Clean Before / After Hero Card */}
            <div className="gw-ba-card">
              <div className="gw-lab-card-head">
                <div>
                  <span className="wow-tag">BEFORE / AFTER + SPOTLIGHT</span>
                  <h3>Drag the divider or shine the flashlight across the canvas</h3>
                </div>
              </div>
              <div className="gw-ba-frame">
                <BeforeAfterHero onQuickEnter={go} />
              </div>
            </div>
          </section>
        )}
      </main>

      {exiting && (
        <div className="portal-warp-flash" aria-hidden="true">
          <div className="warp-badge">
            <span className="pulse-live" />
            <span>Opening {warpLabel}…</span>
          </div>
        </div>
      )}
    </div>
  )
}
