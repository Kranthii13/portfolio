import { SpotlightCard } from './SpotlightCard'

function ScoreRing({ score, accent, label }) {
  const radius = 26
  const circ = 2 * Math.PI * radius
  const offset = circ - (score / 100) * circ

  return (
    <div className="score-ring-wrap" aria-label={`Grade ${label}`}>
      <svg viewBox="0 0 64 64" className="score-ring-svg">
        <circle cx="32" cy="32" r={radius} className="ring-track" />
        <circle
          cx="32"
          cy="32"
          r={radius}
          className="ring-fill"
          stroke={accent}
          strokeDasharray={circ}
          strokeDashoffset={offset}
        />
      </svg>
      <span className="score-ring-text">{label.split(' ')[0]}</span>
    </div>
  )
}

export function EducationSection({ educations, certifications }) {
  return (
    <section id="education" className="section-wrap">
      <div className="container">
        <div className="section-title-wrap animate-on-scroll">
          <span className="eyebrow">
            <i className="fa-solid fa-graduation-cap"></i> Academic Foundation
          </span>
          <h2 className="section-heading">Education &amp; Credentials</h2>
          <p className="section-subheading">
            Formal computer science &amp; AI specialization paired with continuous design and engineering certifications.
          </p>
        </div>

        <div className="edu-bento-grid">
          {educations.map((edu, idx) => (
            <SpotlightCard
              key={edu.degree}
              accent={edu.accent}
              enableTilt
              maxTilt={3}
              className={`edu-bento-card animate-on-scroll ${idx > 0 ? `delay-${idx}` : ''}`}
            >
              <div className="edu-card-top">
                <div className="edu-badge" style={{ color: edu.accent, background: `${edu.accent}18` }}>
                  <i className="fa-solid fa-graduation-cap"></i>
                  <span>{edu.period}</span>
                </div>
                <ScoreRing score={edu.score} accent={edu.accent} label={edu.grade} />
              </div>

              <span className="edu-degree-lbl">{edu.degree}</span>
              <h3 className="edu-major">{edu.major}</h3>
              <p className="edu-institution">
                <i className="fa-solid fa-building-columns"></i> {edu.institution}
              </p>

              <div className="edu-grade-pill">
                CGPA: <strong>{edu.grade}</strong>
              </div>
            </SpotlightCard>
          ))}

          <SpotlightCard
            accent="#10b981"
            enableTilt
            maxTilt={3}
            className="edu-bento-card cert-bento-card animate-on-scroll delay-2"
          >
            <div className="edu-badge" style={{ color: '#10b981', background: '#10b98118' }}>
              <i className="fa-solid fa-certificate"></i>
              <span>Verified Credentials</span>
            </div>
            <h3 className="edu-major cert-heading">Industry Certifications</h3>
            <div className="cert-cards-list">
              {certifications.map((cert) => (
                <div className="cert-item" key={cert.name}>
                  <span
                    className="cert-icon-wrap"
                    style={{ color: cert.color, background: `${cert.color}18` }}
                  >
                    <i className={cert.icon}></i>
                  </span>
                  <div className="cert-text">
                    <strong>{cert.name}</strong>
                    <span>{cert.issuer}</span>
                  </div>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  )
}
