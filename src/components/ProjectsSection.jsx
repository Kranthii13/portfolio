import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { SpotlightCard } from './SpotlightCard'
import { ProjectVisual } from './ProjectVisual'
import { lockBodyScroll, unlockBodyScroll } from './originMotion'

const FILTERS = [
  { id: 'all', label: 'All Systems', icon: 'fa-solid fa-grip' },
  { id: 'ai', label: 'AI & Data', icon: 'fa-solid fa-brain' },
  { id: 'backend', label: 'Backend & Infra', icon: 'fa-solid fa-server' },
  { id: 'web', label: 'Frontend & UI', icon: 'fa-solid fa-layer-group' }
]

export function ProjectsSection({ projects }) {
  const [activeFilter, setActiveFilter] = useState('all')
  const [copiedId, setCopiedId] = useState(null)
  const [selectedProject, setSelectedProject] = useState(null)
  const [indicator, setIndicator] = useState({ left: 0, width: 0 })
  const tabRefs = useRef({})
  const barRef = useRef(null)

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) => p.category === activeFilter)

  // Measure sliding pill indicator
  useLayoutEffect(() => {
    const update = () => {
      const btn = tabRefs.current[activeFilter]
      const bar = barRef.current
      if (!btn || !bar) return
      const bRect = btn.getBoundingClientRect()
      const barRect = bar.getBoundingClientRect()
      setIndicator({
        left: bRect.left - barRect.left,
        width: bRect.width
      })
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [activeFilter])

  // Escape closes project modal
  useEffect(() => {
    if (!selectedProject) return
    lockBodyScroll()
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedProject(null)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      unlockBodyScroll()
      window.removeEventListener('keydown', onKey)
    }
  }, [selectedProject])

  const handleCopyLink = (e, url, id) => {
    e.stopPropagation()
    navigator.clipboard?.writeText(url)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 1800)
  }

  return (
    <section id="projects" className="section-wrap">
      <div className="container">
        <div className="section-title-wrap animate-on-scroll">
          <span className="eyebrow">
            <i className="fa-solid fa-cubes"></i> Technical Portfolio
          </span>
          <h2 className="section-heading">Featured Systems &amp; Architecture</h2>
          <p className="section-subheading">
            Production microservices, AI pipelines, and reactive web platforms. Click any card to inspect its architecture.
          </p>
        </div>

        {/* Sliding Segmented Filter Control */}
        <div className="filter-shell animate-on-scroll visible">
          <div className="filter-bar" ref={barRef} role="tablist" aria-label="Filter projects">
            <div
              className="filter-slider"
              style={{
                transform: `translateX(${indicator.left}px)`,
                width: `${indicator.width}px`
              }}
              aria-hidden="true"
            />
            {FILTERS.map((f) => {
              const count = f.id === 'all' ? projects.length : projects.filter((p) => p.category === f.id).length
              const isActive = activeFilter === f.id
              return (
                <button
                  key={f.id}
                  ref={(el) => { tabRefs.current[f.id] = el }}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`filter-seg-btn ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveFilter(f.id)}
                >
                  <span>{f.label}</span>
                  <span className="filter-count">{count}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Projects Showcase Grid */}
        <div className="projects-grid" key={activeFilter}>
          {filteredProjects.map((project, idx) => (
            <SpotlightCard
              key={project.id}
              accent={project.accent}
              enableTilt
              maxTilt={3.5}
              className="project-card"
              style={{ animationDelay: `${idx * 55}ms` }}
              onClick={() => setSelectedProject(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setSelectedProject(project)
                }
              }}
            >
              {/* Animated Schematic Banner */}
              <div className="project-banner" style={{ background: project.gradient }}>
                <div className="project-banner-noise" aria-hidden="true" />
                <ProjectVisual type={project.visualType} accent={project.accent} />

                <div className="banner-top-row">
                  <span className="banner-badge">{project.badge}</span>
                  <div className="banner-actions">
                    <button
                      type="button"
                      className="banner-icon-btn"
                      onClick={(e) => handleCopyLink(e, project.repoUrl, project.id)}
                      title="Copy repository URL"
                      aria-label="Copy repository URL"
                    >
                      <i className={copiedId === project.id ? 'fa-solid fa-check' : 'fa-regular fa-clone'}></i>
                    </button>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="banner-icon-btn banner-gh-link"
                      onClick={(e) => e.stopPropagation()}
                      title="Open GitHub Repository"
                      aria-label={`View ${project.title} on GitHub`}
                    >
                      <i className="fa-brands fa-github"></i>
                      <span>Repo</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Card Content */}
              <div className="project-body">
                <div className="project-meta-row">
                  <span className="project-tag" style={{ color: project.accent }}>
                    {project.tag}
                  </span>
                  <div className="project-mini-metrics">
                    {project.metrics?.map((m) => (
                      <span key={m} className="mini-metric-chip">{m}</span>
                    ))}
                  </div>
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>

                <div className="project-arch-line">
                  <i className="fa-solid fa-diagram-project" style={{ color: project.accent }}></i>
                  <span>{project.architecture}</span>
                </div>

                <div className="project-tech-row">
                  {project.tech.slice(0, 4).map((t) => (
                    <span key={t} className="tech-chip">{t}</span>
                  ))}
                  {project.tech.length > 4 && (
                    <span className="tech-chip tech-chip-more">+{project.tech.length - 4}</span>
                  )}
                </div>

                <div className="project-footer">
                  <span className="inspect-link" style={{ color: project.accent }}>
                    <span>Inspect Architecture</span>
                    <i className="fa-solid fa-arrow-up-right-from-square"></i>
                  </span>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="repo-text-link"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <i className="fa-brands fa-github"></i> Source
                  </a>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>

      {/* Interactive Project Quick-Inspect Modal */}
      {selectedProject && (
        <div
          className="proj-modal-overlay"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
        >
          <div
            className="proj-modal-card"
            onClick={(e) => e.stopPropagation()}
            style={{ '--modal-accent': selectedProject.accent }}
          >
            <div className="proj-modal-banner" style={{ background: selectedProject.gradient }}>
              <ProjectVisual type={selectedProject.visualType} accent={selectedProject.accent} />
              <button
                type="button"
                className="proj-modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
              <span className="proj-modal-badge">{selectedProject.badge}</span>
            </div>

            <div className="proj-modal-body">
              <div className="project-meta-row">
                <span className="project-tag" style={{ color: selectedProject.accent }}>
                  {selectedProject.tag}
                </span>
                <div className="project-mini-metrics">
                  {selectedProject.metrics?.map((m) => (
                    <span key={m} className="mini-metric-chip">{m}</span>
                  ))}
                </div>
              </div>

              <h3 className="proj-modal-title">{selectedProject.title}</h3>
              <p className="proj-modal-desc">{selectedProject.description}</p>

              <div className="proj-modal-arch">
                <span className="modal-section-label">Architecture Topology</span>
                <div className="proj-arch-box">
                  <i className="fa-solid fa-diagram-project" style={{ color: selectedProject.accent }}></i>
                  <span>{selectedProject.architecture}</span>
                </div>
              </div>

              <div className="proj-modal-features">
                <span className="modal-section-label">Key Architectural Highlights</span>
                <ul>
                  {selectedProject.keyFeatures.map((feat, i) => (
                    <li key={i}>
                      <i className="fa-solid fa-circle-check" style={{ color: selectedProject.accent }}></i>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="proj-modal-tech">
                <span className="modal-section-label">Technology Stack</span>
                <div className="project-tech-row">
                  {selectedProject.tech.map((t) => (
                    <span key={t} className="tech-chip">{t}</span>
                  ))}
                </div>
              </div>

              <div className="proj-modal-actions">
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-glow"
                >
                  <i className="fa-brands fa-github"></i>
                  <span>Inspect Repository on GitHub</span>
                  <i className="fa-solid fa-arrow-right"></i>
                </a>
                <button
                  type="button"
                  className="btn-glass"
                  onClick={(e) => handleCopyLink(e, selectedProject.repoUrl, `modal-${selectedProject.id}`)}
                >
                  <i className={copiedId === `modal-${selectedProject.id}` ? 'fa-solid fa-check' : 'fa-regular fa-clone'}></i>
                  <span>{copiedId === `modal-${selectedProject.id}` ? 'Copied!' : 'Copy Repo URL'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
