import { useState } from 'react'
import {
  GlidingTabs,
  MagneticButton,
  TextDecode,
  VelocityTilt
} from '../components/MotionPrimitives'
import { experiences, keyImpactMetrics } from '../data/portfolioData'

export function ExperiencePage({ navigate }) {
  const exp = experiences[0]
  const [activeProj, setActiveProj] = useState(exp.highlights[0].id)
  const current = exp.highlights.find((h) => h.id === activeProj) || exp.highlights[0]

  const tabs = exp.highlights.map((h) => ({
    value: h.id,
    label: h.project.split(' — ')[0]
  }))

  return (
    <div className="page-enter">
      <section className="page-hero-band">
        <span className="eyebrow">
          <TextDecode text="EXPERIENCE / 2024 — PRESENT" speed={22} />
        </span>
        <h1 className="page-title-rich">
          Scaling <span className="aurora-text"><TextDecode text="AI platforms" speed={28} delay={120} /></span> in production.
        </h1>
        <p className="page-subtitle-rich">
          End-to-end engineering across distributed Trino + Iceberg lakehouses, RAG pipelines, HIPAA-ready telehealth systems, and live telemetry dashboards.
        </p>
      </section>

      <section className="band band-tight-top">
        <VelocityTilt className="exp-shell-rich" accent={current.accent} maxDeg={2.5}>
          <div className="exp-shell-head">
            <div>
              <div className="exp-role-row">
                <h2 className="exp-ed-role">{exp.role}</h2>
                <span className="bh-live-tag"><span className="pulse-live" /> Current</span>
              </div>
              <p className="exp-company-line">
                <i className="fa-solid fa-building"></i> {exp.company} • {exp.location}
              </p>
              <p className="exp-summary-line">{exp.summary}</p>
            </div>
            <span className="exp-period-pill">{exp.period}</span>
          </div>

          <div className="exp-tab-wrap">
            <GlidingTabs items={tabs} value={activeProj} onChange={setActiveProj} ariaLabel="Project spotlight" />
          </div>

          <div className="exp-detail-rich" key={current.id} style={{ '--item-accent': current.accent }}>
            <div className="exp-detail-head">
              <div>
                <span className="project-tag" style={{ color: current.accent }}>{current.tag}</span>
                <h3 className="exp-case-title">{current.project}</h3>
              </div>
              <div className="mini-metrics-row">
                {current.metrics.map((m) => (
                  <span key={m} className="metric-accent-chip" style={{ color: current.accent, borderColor: `${current.accent}44`, background: `${current.accent}16` }}>
                    {m}
                  </span>
                ))}
              </div>
            </div>

            <div className="exp-flow-strip">
              {current.flow.map((step, i) => (
                <div key={step} className="flow-step-wrap">
                  <span className="flow-node">{step}</span>
                  {i < current.flow.length - 1 && (
                    <i className="fa-solid fa-arrow-right flow-arrow" style={{ color: current.accent }} />
                  )}
                </div>
              ))}
            </div>

            <ul className="exp-points-rich">
              {current.points.map((pt, i) => (
                <li key={i}>
                  <span className="bullet-glow" style={{ background: current.accent, boxShadow: `0 0 10px ${current.accent}` }} />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </VelocityTilt>

        <div className="bento-metrics-full" style={{ marginTop: 24 }}>
          {keyImpactMetrics.map((m) => (
            <VelocityTilt key={m.label} className="metric-glass-card" accent={m.accent} maxDeg={5}>
              <span className="mg-num" style={{ color: m.accent }}>{m.metric}</span>
              <span className="mg-label">{m.label}</span>
              <p className="mg-detail">{m.detail}</p>
            </VelocityTilt>
          ))}
        </div>

        <div className="next-page-bar">
          <span className="mono-dim">Next chapter</span>
          <MagneticButton className="btn-glass" onClick={() => navigate('/capabilities')}>
            <span>Capabilities &amp; Stack</span>
            <i className="fa-solid fa-arrow-right"></i>
          </MagneticButton>
        </div>
      </section>
    </div>
  )
}
