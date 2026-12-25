import { useState } from 'react'
import {
  GlidingTabs,
  MagneticButton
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
      <section className="page-hero-band exp-hero-compact">
        <span className="eyebrow">EXPERIENCE · {exp.period}</span>
        <div className="exp-hero-row">
          <div>
            <h1 className="page-title-rich exp-page-title">
              Scaling <span className="aurora-text">AI platforms</span> in production.
            </h1>
            <p className="page-subtitle-rich exp-page-sub">
              Distributed Trino + Iceberg lakehouses, RAG pipelines, telehealth systems, and live telemetry.
            </p>
          </div>
          <MagneticButton className="btn-glass exp-next-top" onClick={() => navigate('/capabilities')}>
            <span>Skills &amp; Stack</span>
            <i className="fa-solid fa-arrow-right"></i>
          </MagneticButton>
        </div>
      </section>

      <section className="band band-tight-top exp-band-compact">
        <div className="spotlight-card exp-shell-rich exp-shell-compact" style={{ '--card-accent': current.accent }}>
          {/* Compact Role Header */}
          <div className="exp-head-compact">
            <div className="exp-head-main">
              <div className="exp-role-row">
                <h2 className="exp-ed-role exp-role-compact">{exp.role}</h2>
                <span className="bh-live-tag"><span className="pulse-live" /> Current</span>
              </div>
              <p className="exp-company-compact">
                <i className="fa-solid fa-building"></i>
                <span>{exp.company} · {exp.location}</span>
              </p>
            </div>
            <span className="exp-period-pill exp-period-compact">{exp.period}</span>
          </div>

          <p className="exp-summary-compact">{exp.summary}</p>

          {/* Integrated 4-up KPI Strip (replaces tall separate cards below) */}
          <div className="exp-kpi-strip">
            {keyImpactMetrics.map((m) => (
              <div key={m.label} className="exp-kpi-tile" style={{ '--kpi-accent': m.accent }}>
                <span className="exp-kpi-num" style={{ color: m.accent }}>{m.metric}</span>
                <span className="exp-kpi-label">{m.label}</span>
              </div>
            ))}
          </div>

          {/* Project Spotlight Switcher */}
          <div className="exp-tab-wrap exp-tab-compact">
            <GlidingTabs
              items={tabs}
              value={activeProj}
              onChange={setActiveProj}
              size="sm"
              ariaLabel="Project spotlight"
            />
          </div>

          {/* Compact 2-Column Project Detail */}
          <div className="exp-detail-rich exp-detail-compact" key={current.id} style={{ '--item-accent': current.accent }}>
            <div className="exp-detail-head exp-detail-head-compact">
              <div style={{ minWidth: 0 }}>
                <span className="project-tag" style={{ color: current.accent }}>{current.tag}</span>
                <h3 className="exp-case-title exp-case-compact">{current.project}</h3>
              </div>
              <div className="mini-metrics-row">
                {current.metrics.map((m) => (
                  <span
                    key={m}
                    className="metric-accent-chip exp-metric-chip-sm"
                    style={{ color: current.accent, borderColor: `${current.accent}44`, background: `${current.accent}14` }}
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>

            <div className="exp-detail-grid">
              <ul className="exp-points-rich exp-points-compact">
                {current.points.map((pt, i) => (
                  <li key={i}>
                    <span className="bullet-glow" style={{ background: current.accent, boxShadow: `0 0 8px ${current.accent}` }} />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="exp-flow-panel">
                <span className="exp-flow-label">Pipeline Flow</span>
                <ol className="pipe-v-list" style={{ '--pipe-accent': current.accent }}>
                  {current.flow.map((step, i) => (
                    <li key={step} className="pipe-v-step">
                      <span className="pipe-v-rail" aria-hidden="true">
                        <span className="pipe-v-dot" />
                        {i < current.flow.length - 1 && <span className="pipe-v-line" />}
                      </span>
                      <span className="pipe-v-name">{step}</span>
                      <span className="pipe-v-idx">0{i + 1}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
