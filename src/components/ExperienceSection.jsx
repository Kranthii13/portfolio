import { useState } from 'react'
import { SpotlightCard } from './SpotlightCard'

export function ExperienceSection({ experiences }) {
  const [selectedIdx, setSelectedIdx] = useState(0)

  return (
    <section id="experience" className="section-wrap">
      <div className="container">
        <div className="section-title-wrap animate-on-scroll">
          <span className="eyebrow">
            <i className="fa-solid fa-route"></i> Track Record
          </span>
          <h2 className="section-heading">Professional Experience</h2>
          <p className="section-subheading">
            Architecting scalable AI workflows, distributed query layers, and mission-critical web platforms.
          </p>
        </div>

        <div className="timeline-shell animate-on-scroll">
          <div className="timeline-rail" aria-hidden="true">
            <div className="timeline-rail-glow" />
          </div>

          {experiences.map((exp, idx) => {
            const activeItem = exp.highlights[selectedIdx] || exp.highlights[0]
            return (
              <div key={idx} className="timeline-entry">
                <div className="timeline-node" aria-hidden="true">
                  <span className="timeline-node-core" />
                </div>

                <SpotlightCard className="exp-shell-card" accent={activeItem.accent}>
                  <div className="exp-header">
                    <div>
                      <div className="exp-role-row">
                        <h3 className="exp-role">{exp.role}</h3>
                        <span className="exp-current-pill">
                          <span className="pulse-live"></span> Current
                        </span>
                      </div>
                      <div className="exp-company">
                        <i className="fa-solid fa-building"></i>
                        <span>{exp.company}</span>
                        <span className="exp-dot">•</span>
                        <span className="exp-loc-inline">
                          <i className="fa-solid fa-location-dot"></i> {exp.location}
                        </span>
                      </div>
                      <p className="exp-summary">{exp.summary}</p>
                    </div>
                    <span className="exp-period-chip">{exp.period}</span>
                  </div>

                  {/* Interactive Project Spotlight Layout */}
                  <div className="exp-interactive-grid">
                    <div className="exp-selector-list" role="tablist" aria-label="Experience projects">
                      {exp.highlights.map((h, hIdx) => {
                        const isActive = hIdx === selectedIdx
                        return (
                          <button
                            key={h.id}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            className={`exp-select-btn ${isActive ? 'active' : ''}`}
                            style={{ '--item-accent': h.accent }}
                            onClick={() => setSelectedIdx(hIdx)}
                          >
                            <div className="exp-sel-top">
                              <span className="exp-sel-tag">{h.tag}</span>
                              <i className="fa-solid fa-chevron-right exp-sel-arrow"></i>
                            </div>
                            <span className="exp-sel-title">{h.project.split(' — ')[0]}</span>
                          </button>
                        )
                      })}
                    </div>

                    <div
                      className="exp-detail-panel"
                      key={activeItem.id}
                      style={{ '--item-accent': activeItem.accent }}
                    >
                      <div className="exp-detail-head">
                        <h4 className="exp-detail-title">{activeItem.project}</h4>
                        <div className="exp-metric-chips">
                          {activeItem.metrics.map((m) => (
                            <span key={m} className="exp-metric-chip">{m}</span>
                          ))}
                        </div>
                      </div>

                      {/* System Architecture Flow Strip */}
                      <div className="exp-flow-strip" aria-label="System flow">
                        {activeItem.flow.map((step, sIdx) => (
                          <div className="flow-step-wrap" key={step}>
                            <span className="flow-node">{step}</span>
                            {sIdx < activeItem.flow.length - 1 && (
                              <i className="fa-solid fa-arrow-right flow-arrow"></i>
                            )}
                          </div>
                        ))}
                      </div>

                      <ul className="exp-detail-bullets">
                        {activeItem.points.map((pt, pIdx) => (
                          <li key={pIdx}>
                            <span className="bullet-mark" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </SpotlightCard>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
