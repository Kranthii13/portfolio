import { useState } from 'react'
import { SpotlightCard } from './SpotlightCard'
import { marqueeTechRow1, marqueeTechRow2 } from '../data/portfolioData'

function MarqueeTrack({ items, reverse = false }) {
  // Duplicate items for seamless CSS infinite marquee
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

export function SkillsSection({ skillCategories }) {
  const [focusedId, setFocusedId] = useState(null)

  return (
    <section id="skills" className="section-wrap">
      <div className="container">
        <div className="section-title-wrap animate-on-scroll">
          <span className="eyebrow">
            <i className="fa-solid fa-microchip"></i> Technical Mastery
          </span>
          <h2 className="section-heading">Capabilities &amp; Tooling</h2>
          <p className="section-subheading">
            Full-spectrum engineering spanning AI agents, lakehouse query engines, distributed APIs, and modern UI systems.
          </p>
        </div>

        {/* Dual-row Infinite Marquee */}
        <div className="tech-marquee-wrap animate-on-scroll" aria-label="Core technology stack">
          <MarqueeTrack items={marqueeTechRow1} />
          <MarqueeTrack items={marqueeTechRow2} reverse />
        </div>

        {/* Interactive Capabilities Bento Grid */}
        <div className="skills-bento-grid">
          {skillCategories.map((cat, idx) => {
            const isDimmed = focusedId && focusedId !== cat.id
            return (
              <SpotlightCard
                key={cat.id}
                accent={cat.accent}
                className={`skill-bento-card animate-on-scroll delay-${(idx % 2) + 1} ${isDimmed ? 'is-dimmed' : ''}`}
                onMouseEnter={() => setFocusedId(cat.id)}
                onMouseLeave={() => setFocusedId(null)}
              >
                <div className="skill-card-head">
                  <div
                    className="skill-icon-box"
                    style={{ color: cat.accent, background: `${cat.accent}18`, borderColor: `${cat.accent}35` }}
                  >
                    <i className={cat.icon}></i>
                  </div>
                  <div>
                    <h3 className="skill-card-title">{cat.title}</h3>
                    <p className="skill-card-sub">{cat.subtitle}</p>
                  </div>
                  <span className="skill-count-pill">{cat.skills.length}</span>
                </div>

                <div className="skill-pill-cloud">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="skill-chip"
                      style={{ '--chip-accent': cat.accent }}
                    >
                      <span className="skill-chip-dot" style={{ background: cat.accent }} />
                      {skill}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            )
          })}
        </div>
      </div>
    </section>
  )
}
