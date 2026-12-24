import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { GlidingTabs, MagneticButton } from './MotionPrimitives'
import { ConnectedProgress } from './InteractionKit'
import { ProjectVisual } from './ProjectVisual'

const MODAL_TABS = [
  { value: 'overview', label: 'Overview' },
  { value: 'architecture', label: 'Architecture' },
  { value: 'deliverables', label: 'Highlights & Stack' }
]

export function ProjectCaseStudyModal({
  project,
  projects = [],
  isStacked = false,
  copied = false,
  onClose,
  onSelectProject,
  onToggleStack,
  onCopyUrl
}) {
  const [tab, setTab] = useState('overview')
  const bodyRef = useRef(null)

  const currentIdx = project ? projects.findIndex((p) => p.id === project.id) : -1
  const canCycle = projects.length > 1 && currentIdx !== -1
  const prevProject = canCycle ? projects[(currentIdx - 1 + projects.length) % projects.length] : null
  const nextProject = canCycle ? projects[(currentIdx + 1) % projects.length] : null

  useEffect(() => {
    setTab('overview')
    if (bodyRef.current) bodyRef.current.scrollTop = 0
  }, [project?.id])

  useEffect(() => {
    if (!project) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.()
      else if (e.key === 'ArrowLeft' && prevProject) onSelectProject?.(prevProject)
      else if (e.key === 'ArrowRight' && nextProject) onSelectProject?.(nextProject)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [nextProject, onClose, onSelectProject, prevProject, project])

  if (!project) return null

  const flowSteps = (project.flow?.length ? project.flow : project.architecture?.split('•').map((s) => s.trim()) || [])
    .filter(Boolean)
    .map((label) => ({ id: label, label }))

  return createPortal(
    <div
      className="pcs-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pcs-modal-title"
    >
      <div
        className="pcs-modal"
        onClick={(e) => e.stopPropagation()}
        style={{ '--pcs-accent': project.accent }}
      >
        {/* Top Accent Line */}
        <div className="pcs-accent-bar" style={{ background: project.gradient }} aria-hidden="true" />

        {/* Sticky Header */}
        <header className="pcs-header">
          <div className="pcs-header-copy">
            <div className="pcs-meta-chips">
              <span className="pcs-chip-accent">{project.badge}</span>
              {project.status && <span className="pcs-chip-muted">{project.status}</span>}
              {project.year && <span className="pcs-chip-muted">{project.year}</span>}
            </div>
            <h2 id="pcs-modal-title" className="pcs-title">{project.title}</h2>
          </div>

          <div className="pcs-header-actions">
            {canCycle && (
              <div className="pcs-cycle-group">
                <button
                  type="button"
                  className="pcs-icon-btn"
                  onClick={() => onSelectProject?.(prevProject)}
                  title={`Previous: ${prevProject.shortTitle}`}
                  aria-label="Previous project"
                >
                  <i className="fa-solid fa-chevron-left"></i>
                </button>
                <span className="pcs-counter">{currentIdx + 1} / {projects.length}</span>
                <button
                  type="button"
                  className="pcs-icon-btn"
                  onClick={() => onSelectProject?.(nextProject)}
                  title={`Next: ${nextProject.shortTitle}`}
                  aria-label="Next project"
                >
                  <i className="fa-solid fa-chevron-right"></i>
                </button>
              </div>
            )}
            <button
              type="button"
              className="pcs-icon-btn pcs-close"
              onClick={onClose}
              title="Close (Esc)"
              aria-label="Close modal"
            >
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>
        </header>

        {/* Scrollable Body */}
        <div className="pcs-body" ref={bodyRef}>
          <div className="pcs-banner" style={{ background: project.gradient }}>
            <div className="project-banner-noise" aria-hidden="true" />
            <ProjectVisual type={project.visualType} />
            <div className="pcs-banner-metrics">
              {project.metrics?.map((m) => (
                <span key={m} className="banner-badge">{m}</span>
              ))}
            </div>
          </div>

          <div className="pcs-tab-bar">
            <GlidingTabs
              items={MODAL_TABS}
              value={tab}
              onChange={setTab}
              size="sm"
              ariaLabel="Project details view"
            />
          </div>

          {tab === 'overview' && (
            <div className="pcs-panel" key="overview">
              <p className="pcs-lead">{project.description}</p>

              <div className="pcs-facts-grid">
                <div className="pcs-fact">
                  <span className="pcs-label">Role</span>
                  <strong>{project.role || 'Full Stack Engineer'}</strong>
                </div>
                <div className="pcs-fact">
                  <span className="pcs-label">Category</span>
                  <strong style={{ textTransform: 'capitalize' }}>{project.category}</strong>
                </div>
                <div className="pcs-fact">
                  <span className="pcs-label">Status</span>
                  <strong>{project.status || 'Shipped'}</strong>
                </div>
                <div className="pcs-fact">
                  <span className="pcs-label">Year</span>
                  <strong>{project.year || '2025'}</strong>
                </div>
              </div>

              {(project.problem || project.solution) && (
                <div className="pcs-ps-grid">
                  {project.problem && (
                    <div className="pcs-info-box">
                      <span className="pcs-label">
                        <i className="fa-solid fa-triangle-exclamation"></i> Problem
                      </span>
                      <p>{project.problem}</p>
                    </div>
                  )}
                  {project.solution && (
                    <div className="pcs-info-box is-solution">
                      <span className="pcs-label">
                        <i className="fa-solid fa-bolt"></i> Engineering Approach
                      </span>
                      <p>{project.solution}</p>
                    </div>
                  )}
                </div>
              )}

              {project.outcomes?.length > 0 && (
                <div className="pcs-section">
                  <span className="pcs-label">Outcomes &amp; Impact</span>
                  <ul className="drawer-feat-list">
                    {project.outcomes.map((o, i) => (
                      <li key={i}>
                        <i className="fa-solid fa-circle-check" style={{ color: 'var(--emerald)' }}></i>
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {tab === 'architecture' && (
            <div className="pcs-panel" key="architecture">
              {flowSteps.length > 0 && (
                <div className="pcs-flow-box">
                  <span className="pcs-label">System Pipeline Flow</span>
                  <div className="pcs-flow-wrap">
                    <ConnectedProgress
                      steps={flowSteps}
                      activeIndex={flowSteps.length - 1}
                      ariaLabel={`${project.shortTitle} system flow`}
                    />
                  </div>
                </div>
              )}

              <div className="pcs-info-box">
                <span className="pcs-label">Architecture Topology</span>
                <p className="pcs-mono-line">{project.architecture}</p>
              </div>

              <div className="pcs-section">
                <span className="pcs-label">Key Engineering Decisions</span>
                <ul className="drawer-feat-list">
                  {project.keyFeatures?.map((feat, i) => (
                    <li key={i}>
                      <i className="fa-solid fa-layer-group" style={{ color: 'var(--accent)' }}></i>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {tab === 'deliverables' && (
            <div className="pcs-panel" key="deliverables">
              {project.deliverables?.length > 0 && (
                <div className="pcs-section">
                  <span className="pcs-label">Modules &amp; Deliverables Shipped</span>
                  <div className="pcs-deliv-grid">
                    {project.deliverables.map((d, i) => (
                      <div key={i} className="pcs-deliv-item">
                        <span className="pcs-deliv-num">0{i + 1}</span>
                        <span>{d}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="pcs-section">
                <span className="pcs-label">Technology Stack</span>
                <div className="project-tech-row" style={{ marginBottom: 0 }}>
                  {project.tech?.map((t) => (
                    <span key={t} className="tech-chip">{t}</span>
                  ))}
                </div>
              </div>

              <div className="pcs-section">
                <span className="pcs-label">Feature Checklist</span>
                <ul className="drawer-feat-list">
                  {project.keyFeatures?.map((feat, i) => (
                    <li key={i}>
                      <i className="fa-solid fa-circle-check" style={{ color: 'var(--accent)' }}></i>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Sticky Footer */}
        <footer className="pcs-footer">
          <div className="pcs-footer-left">
            <button
              type="button"
              className={`pcs-util-btn ${isStacked ? 'is-active' : ''}`}
              onClick={(e) => onToggleStack?.(project.id, e.currentTarget)}
            >
              <i className={isStacked ? 'fa-solid fa-check' : 'fa-solid fa-layer-group'}></i>
              <span>{isStacked ? 'In Compare Stack' : 'Add to Compare'}</span>
            </button>
            <button
              type="button"
              className="pcs-util-btn"
              onClick={(e) => onCopyUrl?.(e, project.repoUrl, `modal-${project.id}`)}
            >
              <i className={copied ? 'fa-solid fa-check' : 'fa-regular fa-clone'}></i>
              <span>{copied ? 'Copied!' : 'Copy URL'}</span>
            </button>
          </div>

          <div className="pcs-footer-right">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass"
                style={{ height: 40, padding: '0 18px', fontSize: 13 }}
              >
                <i className="fa-solid fa-arrow-up-right-from-square"></i>
                <span>Live Demo</span>
              </a>
            )}
            <MagneticButton
              as="a"
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-glow"
              style={{ height: 40, padding: '0 20px', fontSize: 13 }}
            >
              <i className="fa-brands fa-github"></i>
              <span>Open on GitHub</span>
            </MagneticButton>
          </div>
        </footer>
      </div>
    </div>,
    document.body
  )
}
