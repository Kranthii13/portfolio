import { useEffect, useMemo, useState } from 'react'
import {
  DragLift,
  GlidingTabs,
  MagneticButton,
  SearchExpand,
  TextDecode
} from '../components/MotionPrimitives'
import { ProjectVisual } from '../components/ProjectVisual'
import { projects as initialProjects } from '../data/portfolioData'

export function WorkPage({ initialProjectId = null, onCopy }) {
  const [items, setItems] = useState(initialProjects)
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(() =>
    initialProjectId ? initialProjects.find((p) => p.id === initialProjectId) || null : null
  )
  const [copiedId, setCopiedId] = useState(null)

  useEffect(() => {
    if (initialProjectId) {
      const m = items.find((p) => p.id === initialProjectId)
      if (m) setSelected(m)
    }
  }, [initialProjectId, items])

  useEffect(() => {
    if (!selected) return
    document.body.style.overflow = 'hidden'
    const onKey = (e) => { if (e.key === 'Escape') setSelected(null) }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [selected])

  const tabs = useMemo(
    () => [
      { value: 'all', label: 'All Systems', count: items.length },
      { value: 'ai', label: 'AI & Data', count: items.filter((p) => p.category === 'ai').length },
      { value: 'backend', label: 'Backend & Infra', count: items.filter((p) => p.category === 'backend').length },
      { value: 'web', label: 'Frontend & UI', count: items.filter((p) => p.category === 'web').length }
    ],
    [items]
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return items.filter((p) => {
      if (filter !== 'all' && p.category !== filter) return false
      if (!q) return true
      return (
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tag.toLowerCase().includes(q) ||
        p.tech.some((t) => t.toLowerCase().includes(q))
      )
    })
  }, [filter, items, query])

  const handleReorder = (fromId, toId) => {
    setItems((prev) => {
      const next = [...prev]
      const a = next.findIndex((p) => p.id === fromId)
      const b = next.findIndex((p) => p.id === toId)
      if (a === -1 || b === -1) return prev
      const [moved] = next.splice(a, 1)
      next.splice(b, 0, moved)
      return next
    })
  }

  const copyRepo = (e, url, id) => {
    e.stopPropagation()
    navigator.clipboard?.writeText(url)
    setCopiedId(id)
    onCopy?.('Repository URL copied')
    setTimeout(() => setCopiedId(null), 1800)
  }

  return (
    <div className="page-enter">
      <section className="page-hero-band">
        <span className="eyebrow">
          <TextDecode text={`WORK / ${items.length} SHIPPED SYSTEMS`} speed={22} />
        </span>
        <h1 className="page-title-rich">
          Production <span className="aurora-text"><TextDecode text="architecture" speed={28} delay={120} /></span> &amp; repositories.
        </h1>
        <p className="page-subtitle-rich">
          Grab and drag any card to physically lift and reorder your board. Click any system to open the full architecture drawer.
        </p>

        <div className="work-controls-bar">
          <GlidingTabs items={tabs} value={filter} onChange={setFilter} ariaLabel="Filter projects" />
          <SearchExpand value={query} onChange={setQuery} placeholder="Search systems or tech..." />
        </div>
      </section>

      <section className="band band-tight-top">
        {filtered.length === 0 ? (
          <div className="empty-state-rich">
            <p>No systems match “{query}”.</p>
            <button type="button" className="btn-glass" onClick={() => { setQuery(''); setFilter('all') }}>
              Reset filters
            </button>
          </div>
        ) : (
          <div className="projects-full-grid" key={`${filter}-${query}`}>
            {filtered.map((project) => (
              <DragLift
                key={project.id}
                dragId={project.id}
                accent={project.accent}
                className="project-glass-card"
                onReorder={handleReorder}
                onClick={() => setSelected(project)}
              >
                <div className="project-banner" style={{ background: project.gradient }}>
                  <div className="project-banner-noise" aria-hidden="true" />
                  <ProjectVisual type={project.visualType} />
                  <div className="banner-top-row">
                    <span className="banner-badge">{project.badge}</span>
                    <div className="banner-actions">
                      <span className="banner-grip" title="Drag to reorder">
                        <i className="fa-solid fa-grip-vertical"></i>
                      </span>
                      <button
                        type="button"
                        className="banner-icon-btn"
                        onClick={(e) => copyRepo(e, project.repoUrl, project.id)}
                        title="Copy repository URL"
                      >
                        <i className={copiedId === project.id ? 'fa-solid fa-check' : 'fa-regular fa-clone'}></i>
                      </button>
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="banner-icon-btn"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <i className="fa-brands fa-github"></i>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="project-body">
                  <div className="project-meta-row">
                    <span className="project-tag" style={{ color: project.accent }}>{project.tag}</span>
                    <div className="mini-metrics-row">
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
                      <span className="tech-chip">+{project.tech.length - 4}</span>
                    )}
                  </div>
                  <div className="project-footer">
                    <span className="inspect-link" style={{ color: project.accent }}>
                      Inspect Specs <i className="fa-solid fa-arrow-up-right-from-square"></i>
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
              </DragLift>
            ))}
          </div>
        )}
      </section>

      {selected && (
        <div className="drawer-overlay" onClick={() => setSelected(null)} role="dialog" aria-modal="true">
          <aside className="case-drawer" onClick={(e) => e.stopPropagation()} style={{ '--modal-accent': selected.accent }}>
            <div className="drawer-banner" style={{ background: selected.gradient }}>
              <ProjectVisual type={selected.visualType} />
              <button type="button" className="drawer-close-btn" onClick={() => setSelected(null)} aria-label="Close">
                <i className="fa-solid fa-xmark"></i>
              </button>
              <span className="drawer-badge">{selected.badge}</span>
            </div>

            <div className="drawer-body">
              <span className="project-tag" style={{ color: selected.accent }}>{selected.tag}</span>
              <h2 className="drawer-title">{selected.title}</h2>
              <p className="drawer-desc">{selected.description}</p>

              <div className="drawer-block">
                <span className="drawer-label">Architecture Topology</span>
                <div className="project-arch-line">{selected.architecture}</div>
              </div>

              <div className="drawer-block">
                <span className="drawer-label">Engineering Highlights</span>
                <ul className="drawer-feat-list">
                  {selected.keyFeatures.map((feat, i) => (
                    <li key={i}>
                      <i className="fa-solid fa-circle-check" style={{ color: selected.accent }}></i>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="drawer-block">
                <span className="drawer-label">Stack</span>
                <div className="project-tech-row">
                  {selected.tech.map((t) => <span key={t} className="tech-chip">{t}</span>)}
                </div>
              </div>

              <div className="drawer-actions">
                <MagneticButton as="a" href={selected.repoUrl} target="_blank" rel="noopener noreferrer" className="btn-primary-glow">
                  <i className="fa-brands fa-github"></i>
                  <span>Open on GitHub</span>
                </MagneticButton>
                <button type="button" className="btn-glass" onClick={(e) => copyRepo(e, selected.repoUrl, `drawer-${selected.id}`)}>
                  <i className={copiedId === `drawer-${selected.id}` ? 'fa-solid fa-check' : 'fa-regular fa-clone'}></i>
                  <span>{copiedId === `drawer-${selected.id}` ? 'Copied!' : 'Copy URL'}</span>
                </button>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  )
}
