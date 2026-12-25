import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { GlidingTabs, MagneticButton } from './MotionPrimitives'
import { ConnectedProgress, rubberBand } from './InteractionKit'
import { ProjectVisual } from './ProjectVisual'
import {
  hideOriginSource,
  lockBodyScroll,
  playOriginEnter,
  playOriginExit,
  restoreOriginSource,
  unlockBodyScroll
} from './originMotion'

const MODAL_TABS = [
  { value: 'overview', label: 'Overview' },
  { value: 'architecture', label: 'Architecture' },
  { value: 'deliverables', label: 'Highlights & Stack' }
]

export function ProjectCaseStudyModal({
  project: projectProp,
  projects = [],
  isStacked = false,
  copied = false,
  onClose,
  onSelectProject,
  onToggleStack,
  onCopyUrl
}) {
  const [tab, setTab] = useState('overview')
  const [mounted, setMounted] = useState(Boolean(projectProp))
  const lastProjRef = useRef(projectProp)
  if (projectProp) lastProjRef.current = projectProp
  const project = projectProp || lastProjRef.current

  const bodyRef = useRef(null)
  const contentRef = useRef(null)
  const modalRef = useRef(null)
  const backdropRef = useRef(null)

  useEffect(() => {
    if (projectProp) {
      setMounted(true)
    } else if (mounted && modalRef.current) {
      if (backdropRef.current) {
        backdropRef.current.style.pointerEvents = 'none'
        backdropRef.current.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: 300,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'forwards'
        })
      }
      const sel = lastProjRef.current ? `[data-project-card-id="${lastProjRef.current.id}"]` : '.project-glass-card'
      playOriginExit(modalRef.current, sel, () => setMounted(false))
    } else {
      setMounted(false)
    }
  }, [projectProp]) // eslint-disable-line react-hooks/exhaustive-deps

  useLayoutEffect(() => {
    if (mounted && projectProp && modalRef.current) {
      if (backdropRef.current) {
        backdropRef.current.style.pointerEvents = ''
        backdropRef.current.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: 300,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'both'
        })
      }
      const sel = `[data-project-card-id="${projectProp.id}"]`
      playOriginEnter(modalRef.current, sel)
    }
  }, [mounted, Boolean(projectProp)]) // eslint-disable-line react-hooks/exhaustive-deps

  // When cycling prev/next inside the modal, keep the newly active card's slot quiet so close lands inside it
  const prevOpenIdRef = useRef(projectProp?.id)
  useEffect(() => {
    if (!projectProp || !mounted) {
      prevOpenIdRef.current = null
      return
    }
    const prevId = prevOpenIdRef.current
    if (prevId && prevId !== projectProp.id) {
      const oldCard = document.querySelector(`[data-project-card-id="${prevId}"]`)
      const newCard = document.querySelector(`[data-project-card-id="${projectProp.id}"]`)
      if (oldCard) restoreOriginSource(oldCard)
      if (newCard) {
        hideOriginSource(newCard)
        if (modalRef.current) {
          modalRef.current.__kbHiddenSrc = newCard
          modalRef.current.dataset.flipSelector = `[data-project-card-id="${projectProp.id}"]`
        }
      }
    }
    prevOpenIdRef.current = projectProp.id
  }, [projectProp?.id, mounted])

  const currentIdx = project ? projects.findIndex((p) => p.id === project.id) : -1
  const canCycle = projects.length > 1 && currentIdx !== -1
  const prevProject = canCycle ? projects[(currentIdx - 1 + projects.length) % projects.length] : null
  const nextProject = canCycle ? projects[(currentIdx + 1) % projects.length] : null

  useEffect(() => {
    setTab('overview')
    if (bodyRef.current) bodyRef.current.scrollTop = 0
    if (contentRef.current) contentRef.current.style.transform = ''
  }, [project?.id])

  // CRITICAL: key scroll-lock strictly to projectProp (NOT cached exit project) so scrolling ALWAYS unlocks!
  useEffect(() => {
    if (!projectProp) return
    lockBodyScroll()
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.()
      else if (e.key === 'ArrowLeft' && prevProject) onSelectProject?.(prevProject)
      else if (e.key === 'ArrowRight' && nextProject) onSelectProject?.(nextProject)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      unlockBodyScroll()
      window.removeEventListener('keydown', onKey)
    }
  }, [nextProject, onClose, onSelectProject, prevProject, projectProp])

  // Native iOS-style rubber-band overscroll isolated strictly to the modal body (no layout shift, no bounce)
  useEffect(() => {
    const body = bodyRef.current
    const inner = contentRef.current
    if (!body || !inner || !project) return

    const LIMIT = 46
    let target = 0
    let current = 0
    let touchActive = false
    let touchStartY = null
    let rafId = null
    let releaseTimer = null

    const pump = () => {
      const k = touchActive ? 0.34 : 0.14
      current += (target - current) * k

      if (!touchActive && Math.abs(target) < 0.1 && Math.abs(current) < 0.15) {
        current = 0
        target = 0
        inner.style.transform = ''
        rafId = null
        return
      }

      const display = rubberBand(current, LIMIT)
      inner.style.transform = `translate3d(0, ${display.toFixed(2)}px, 0)`
      rafId = requestAnimationFrame(pump)
    }

    const ensureLoop = () => {
      if (rafId === null) rafId = requestAnimationFrame(pump)
    }

    const scheduleRelease = (ms = 110) => {
      if (releaseTimer) clearTimeout(releaseTimer)
      releaseTimer = setTimeout(() => {
        target = 0
        ensureLoop()
      }, ms)
    }

    const onBodyWheel = (e) => {
      const atTop = body.scrollTop <= 0.5 && e.deltaY < 0
      const atBottom = body.scrollTop + body.clientHeight >= body.scrollHeight - 1 && e.deltaY > 0
      if (atTop || atBottom) {
        e.preventDefault()
        e.stopPropagation()
        target = Math.max(-200, Math.min(200, target - e.deltaY * 0.44))
        ensureLoop()
        scheduleRelease(105)
      } else {
        e.stopPropagation()
        target = 0
      }
    }

    const onTouchStart = (e) => {
      touchStartY = e.touches[0]?.clientY ?? null
      touchActive = false
    }

    const onTouchMove = (e) => {
      if (touchStartY === null) return
      const curr = e.touches[0]?.clientY ?? touchStartY
      const delta = curr - touchStartY
      const atTop = body.scrollTop <= 0.5 && delta > 0
      const atBottom = body.scrollTop + body.clientHeight >= body.scrollHeight - 1 && delta < 0
      if (atTop || atBottom) {
        e.preventDefault()
        e.stopPropagation()
        touchActive = true
        if (releaseTimer) clearTimeout(releaseTimer)
        target = Math.max(-240, Math.min(240, delta))
        ensureLoop()
      } else {
        e.stopPropagation()
      }
    }

    const onTouchEnd = () => {
      touchStartY = null
      touchActive = false
      target = 0
      ensureLoop()
    }

    body.addEventListener('wheel', onBodyWheel, { passive: false })
    body.addEventListener('touchstart', onTouchStart, { passive: true })
    body.addEventListener('touchmove', onTouchMove, { passive: false })
    body.addEventListener('touchend', onTouchEnd, { passive: true })
    body.addEventListener('touchcancel', onTouchEnd, { passive: true })
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId)
      if (releaseTimer) clearTimeout(releaseTimer)
      inner.style.transform = ''
      body.removeEventListener('wheel', onBodyWheel)
      body.removeEventListener('touchstart', onTouchStart)
      body.removeEventListener('touchmove', onTouchMove)
      body.removeEventListener('touchend', onTouchEnd)
      body.removeEventListener('touchcancel', onTouchEnd)
    }
  }, [project, tab])

  if (!mounted || !project) return null

  const flowSteps = (project.flow?.length ? project.flow : project.architecture?.split('•').map((s) => s.trim()) || [])
    .filter(Boolean)
    .map((label) => ({ id: label, label }))

  return createPortal(
    <div
      ref={backdropRef}
      className="pcs-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pcs-modal-title"
    >
      <div
        ref={modalRef}
        className="pcs-modal kb-waapi-origin"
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

        {/* Scrollable Body with isolated native-style rubber-band overscroll */}
        <div className="pcs-body" ref={bodyRef}>
          <div className="pcs-body-inner" ref={contentRef}>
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
