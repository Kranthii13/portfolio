import { useState } from 'react'
import {
  GlidingTabs,
  MagneticButton,
  TextDecode,
  VelocityTilt
} from '../components/MotionPrimitives'
import {
  certifications,
  educations,
  marqueeTechRow1,
  marqueeTechRow2,
  skillCategories
} from '../data/portfolioData'

function MarqueeTrack({ items, reverse = false }) {
  const doubled = [...items, ...items]
  return (
    <div className="marquee-viewport">
      <div className={`marquee-track ${reverse ? 'reverse' : ''}`}>
        {doubled.map((item, idx) => (
          <div className="marquee-pill" key={`${item.label}-${idx}`}>
            <i className={item.icon} style={{ color: item.color }}></i>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function ScoreRing({ score, accent, label }) {
  const r = 26
  const c = 2 * Math.PI * r
  const offset = c - (score / 100) * c
  return (
    <div className="score-ring-wrap">
      <svg viewBox="0 0 64 64" className="score-ring-svg">
        <circle cx="32" cy="32" r={r} className="ring-track" />
        <circle cx="32" cy="32" r={r} className="ring-fill" stroke={accent} strokeDasharray={c} strokeDashoffset={offset} />
      </svg>
      <span className="score-ring-text">{label.split(' ')[0]}</span>
    </div>
  )
}

export function CapabilitiesPage({ navigate }) {
  const [catFilter, setCatFilter] = useState('all')
  const tabs = [
    { value: 'all', label: 'All Domains' },
    ...skillCategories.map((c) => ({ value: c.id, label: c.title.split(' ')[0] }))
  ]
  const visible = catFilter === 'all' ? skillCategories : skillCategories.filter((c) => c.id === catFilter)

  return (
    <div className="page-enter">
      <section className="page-hero-band">
        <span className="eyebrow">CAPABILITIES &amp; CREDENTIALS</span>
        <h1 className="page-title-rich">
          Full-spectrum <span className="aurora-text">engineering</span> craft.
        </h1>
        <p className="page-subtitle-rich">
          From distributed data engines and autonomous LLM agents to tactile, high-FPS front-end architectures.
        </p>

        <div className="work-controls-bar">
          <GlidingTabs items={tabs} value={catFilter} onChange={setCatFilter} ariaLabel="Filter skills" />
        </div>
      </section>

      <section className="tech-marquee-band">
        <MarqueeTrack items={marqueeTechRow1} />
        <MarqueeTrack items={marqueeTechRow2} reverse />
      </section>

      <section className="band">
        <div className="skills-full-grid" key={catFilter}>
          {visible.map((cat) => {
            const coreSkills = cat.core || cat.skills || []
            const integratedSkills = cat.integrated || []
            const total = coreSkills.length + integratedSkills.length
            return (
              <VelocityTilt key={cat.id} accent={cat.accent} className="skill-rich-card" maxDeg={3.5}>
                <div className="skill-card-head">
                  <div className="skill-icon-box" style={{ color: cat.accent, background: `${cat.accent}1a`, borderColor: `${cat.accent}38` }}>
                    <i className={cat.icon}></i>
                  </div>
                  <div>
                    <h2 className="skill-card-title">{cat.title}</h2>
                    <p className="skill-card-sub">{cat.subtitle}</p>
                  </div>
                  <span className="skill-count-pill">{total}</span>
                </div>

                <div className="skill-group-block">
                  <span className="skill-group-label">Core / Built Independently</span>
                  <div className="skill-pill-cloud">
                    {coreSkills.map((s) => (
                      <span key={s} className="skill-chip is-core" style={{ '--chip-accent': cat.accent }}>
                        <span className="skill-chip-dot" style={{ background: cat.accent }} />
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {integratedSkills.length > 0 && (
                  <div className="skill-group-block" style={{ marginTop: 14 }}>
                    <span className="skill-group-label is-integrated">Integrated / Ecosystem</span>
                    <div className="skill-pill-cloud">
                      {integratedSkills.map((s) => (
                        <span key={s} className="skill-chip is-integrated" style={{ '--chip-accent': cat.accent }}>
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </VelocityTilt>
            )
          })}
        </div>
      </section>

      <section className="band">
        <span className="eyebrow">ACADEMIC FOUNDATION</span>
        <h2 className="band-title-rich" style={{ marginBottom: 32 }}>Education &amp; Certifications</h2>

        <div className="edu-full-grid">
          {educations.map((edu) => (
            <VelocityTilt key={edu.degree} accent={edu.accent} className="edu-rich-card" maxDeg={4.5}>
              <div className="edu-card-top">
                <span className="edu-badge" style={{ color: edu.accent, background: `${edu.accent}1a` }}>
                  <i className="fa-solid fa-graduation-cap"></i> {edu.period}
                </span>
                <ScoreRing score={edu.score} accent={edu.accent} label={edu.grade} />
              </div>
              <span className="mono-dim">{edu.degree}</span>
              <h3 className="edu-major">{edu.major}</h3>
              <p className="edu-inst">{edu.institution}</p>
              <span className="edu-grade-pill">CGPA: <strong>{edu.grade}</strong></span>
            </VelocityTilt>
          ))}

          <VelocityTilt accent="#10b981" className="edu-rich-card" maxDeg={4.5}>
            <span className="edu-badge" style={{ color: '#10b981', background: '#10b9811a', width: 'fit-content' }}>
              <i className="fa-solid fa-certificate"></i> Verified
            </span>
            <h3 className="edu-major" style={{ marginTop: 18, marginBottom: 14 }}>Certifications</h3>
            <div className="cert-cards-list">
              {certifications.map((c) => (
                <div key={c.name} className="cert-item">
                  <span className="cert-icon-wrap" style={{ color: c.color, background: `${c.color}1a` }}>
                    <i className={c.icon}></i>
                  </span>
                  <div className="cert-text">
                    <strong>{c.name}</strong>
                    <span>{c.issuer}</span>
                  </div>
                </div>
              ))}
            </div>
          </VelocityTilt>
        </div>

        <div className="next-page-bar">
          <span className="mono-dim">Let&apos;s connect</span>
          <MagneticButton className="btn-primary-glow" onClick={() => navigate('/contact')}>
            <span>Contact Page</span>
            <i className="fa-solid fa-arrow-right"></i>
          </MagneticButton>
        </div>
      </section>
    </div>
  )
}
