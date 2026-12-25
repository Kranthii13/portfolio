import { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  GlidingTabs,
  SearchExpand
} from '../components/MotionPrimitives'
import {
  AnimatedEmptyState,
  SelectionToolbar,
  SwipeActionCard,
  spawnParticleBurst
} from '../components/InteractionKit'
import { ProjectCaseStudyModal } from '../components/ProjectCaseStudyModal'
import { ProjectVisual } from '../components/ProjectVisual'
import { captureOrigin, lockBodyScroll, runCardViewTransition, unlockBodyScroll } from '../components/originMotion'
import { projects as initialProjects } from '../data/portfolioData'

export function WorkPage({ initialProjectId = null, gridCols = 3, onCopy }) {
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const [selectedIds, setSelectedIds] = useState([])
  const [showCompare, setShowCompare] = useState(false)
  const [selected, setSelected] = useState(() =>
    initialProjectId ? initialProjects.find((p) => p.id === initialProjectId) || null : null
  )
  const [copiedId, setCopiedId] = useState(null)

  useEffect(() => {
    if (initialProjectId) {
      const m = initialProjects.find((p) => p.id === initialProjectId)
      if (m) setSelected(m)
    }
  }, [initialProjectId])

  useEffect(() => {
    if (!showCompare) return
    lockBodyScroll()
    const onKey = (e) => {
      if (e.key === 'Escape') setShowCompare(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      unlockBodyScroll()
      window.removeEventListener('keydown', onKey)
    }
  }, [showCompare])

  const tabs = useMemo(
    () => [
      { value: 'all', label: 'All Systems', count: initialProjects.length },
      { value: 'ai', label: 'AI & Data', count: initialProjects.filter((p) => p.category === 'ai').length },
      { value: 'backend', label: 'Backend & Infra', count: initialProjects.filter((p) => p.category === 'backend').length },
      { value: 'web', label: 'Frontend & UI', count: initialProjects.filter((p) => p.category === 'web').length }
    ],
    []
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return initialProjects.filter((p) => {
      if (filter !== 'all' && p.category !== filter) return false
      if (!q) return true
      return (
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tag.toLowerCase().includes(q) ||
        p.tech.some((t) => t.toLowerCase().includes(q))
      )
    })
  }, [filter, query])

  const selectedItems = useMemo(
    () => selectedIds.map((id) => initialProjects.find((p) => p.id === id)).filter(Boolean),
    [selectedIds]
  )

  const toggleSelect = (id, originEl) => {
    setSelectedIds((prev) => {
      const exists = prev.includes(id)
      if (!exists && originEl) {
        spawnParticleBurst(originEl, { count: 12, spread: 48 })
      }
      return exists ? prev.filter((x) => x !== id) : [...prev, id]
    })
  }

  const copyRepo = (e, url, id) => {
    e?.stopPropagation()
    navigator.clipboard?.writeText(url)
    setCopiedId(id)
    onCopy?.('Repository URL copied')
    if (e?.currentTarget) {
      spawnParticleBurst(e.currentTarget, { count: 10, spread: 40 })
    }
    setTimeout(() => setCopiedId(null), 1800)
  }

  const copyAllSelectedUrls = () => {
    const urls = selectedItems.map((p) => `${p.shortTitle}: ${p.repoUrl}`).join('\n')
    navigator.clipboard?.writeText(urls)
    onCopy?.(`Copied ${selectedItems.length} repository URLs`)
  }

  return (
    <div className="page-enter">
      <section className="page-hero-band">
        <span className="eyebrow">Work · {initialProjects.length} shipped systems</span>
        <h1 className="page-title-rich">
          Production <span className="aurora-text">architecture</span> &amp; repositories.
        </h1>
        <p className="page-subtitle-rich">
          Swipe right on any card to stack &amp; compare, swipe left to copy its repository URL, or click to inspect full specifications.
        </p>

        <div className="work-controls-bar">
          <GlidingTabs items={tabs} value={filter} onChange={setFilter} ariaLabel="Filter projects" />
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="work-match-pill" aria-live="polite">
              {filtered.length} / {initialProjects.length} shown
            </span>
            <SearchExpand value={query} onChange={setQuery} placeholder="Search systems or tech..." />
          </div>
        </div>
        <span className="work-swipe-hint">
          <i className="fa-solid fa-arrows-left-right"></i>
          <span>Tip: Swipe cards right to select for side-by-side comparison • left to copy repo URL</span>
        </span>
      </section>

      <section className="band band-tight-top" style={{ paddingBottom: selectedItems.length > 0 ? 120 : undefined }}>
        {filtered.length === 0 ? (
          <AnimatedEmptyState
            key={`empty-${filter}-${query}`}
            query={query || filter}
            onSuggestion={(tag) => {
              setFilter('all')
              setQuery(tag)
            }}
            onReset={() => {
              setQuery('')
              setFilter('all')
            }}
          />
        ) : (
          <div className={`projects-full-grid cols-${gridCols}`} key={`${filter}-${query}`}>
            {filtered.map((project) => {
              const isSelected = selectedIds.includes(project.id)
              return (
                <SwipeActionCard
                  key={project.id}
                  rightLabel={isSelected ? 'Unselect' : 'Stack'}
                  rightIcon={isSelected ? 'fa-solid fa-minus' : 'fa-solid fa-layer-group'}
                  leftLabel="Copy URL"
                  leftIcon="fa-regular fa-clone"
                  onSwipeRight={() => toggleSelect(project.id)}
                  onSwipeLeft={() => copyRepo(null, project.repoUrl, project.id)}
                >
                  <article
                    data-project-card-id={project.id}
                    className={`spotlight-card project-glass-card ${isSelected ? 'is-selected' : ''}`}
                    style={{ '--card-accent': project.accent, cursor: 'pointer' }}
                    onClick={(e) => {
                      captureOrigin(e.currentTarget)
                      runCardViewTransition({
                        cardId: project.id,
                        opening: true,
                        update: () => setSelected(project)
                      })
                    }}
                  >
                    <div className="project-banner" style={{ background: project.gradient }}>
                      <div className="project-banner-noise" aria-hidden="true" />
                      <ProjectVisual type={project.visualType} />
                      <div className="banner-top-row">
                        <span className="banner-badge">{project.badge}</span>
                        <div className="banner-actions">
                          <button
                            type="button"
                            className={`select-check-btn ${isSelected ? 'active' : ''}`}
                            onClick={(e) => {
                              e.stopPropagation()
                              toggleSelect(project.id, e.currentTarget)
                            }}
                            title={isSelected ? 'Remove from comparison stack' : 'Add to comparison stack'}
                            aria-pressed={isSelected}
                            aria-label={isSelected ? `Deselect ${project.shortTitle}` : `Select ${project.shortTitle}`}
                          >
                            <i className={isSelected ? 'fa-solid fa-check' : 'fa-solid fa-plus'}></i>
                          </button>
                          <button
                            type="button"
                            className="banner-icon-btn"
                            onClick={(e) => copyRepo(e, project.repoUrl, project.id)}
                            title="Copy repository URL"
                            aria-label={`Copy ${project.shortTitle} URL`}
                          >
                            <i className={copiedId === project.id ? 'fa-solid fa-check' : 'fa-regular fa-clone'}></i>
                          </button>
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="banner-icon-btn"
                            onClick={(e) => e.stopPropagation()}
                            aria-label={`Open ${project.shortTitle} on GitHub`}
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
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
                          {project.demoUrl && (
                            <a
                              href={project.demoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="repo-text-link"
                              style={{ color: project.accent }}
                              onClick={(e) => e.stopPropagation()}
                            >
                              <i className="fa-solid fa-arrow-up-right-from-square"></i> Live
                            </a>
                          )}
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
                    </div>
                  </article>
                </SwipeActionCard>
              )
            })}
          </div>
        )}
      </section>

      {/* 08. Selection-Aware Floating Toolbar + 10. Multi-Selection Stack + 07. Hold-to-Clear */}
      <SelectionToolbar
        selectedItems={selectedItems}
        onCompare={() => setShowCompare(true)}
        onCopyAll={copyAllSelectedUrls}
        onRemoveOne={(id) => toggleSelect(id)}
        onClear={() => {
          setSelectedIds([])
          onCopy?.('Selection cleared')
        }}
      />

      {/* Side-by-Side Compare Modal (portal-mounted so it never clips under header/transforms) */}
      {showCompare && selectedItems.length >= 2 && createPortal(
        <div
          className="cmd-overlay"
          style={{ alignItems: 'center', paddingTop: 20, zIndex: 3100 }}
          onClick={() => setShowCompare(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Compare selected systems"
        >
          <div className="compare-modal" onClick={(e) => e.stopPropagation()}>
            <div className="compare-modal-head">
              <div>
                <span className="eyebrow" style={{ marginBottom: 6 }}>COMPARING {selectedItems.length} SYSTEMS</span>
                <h2 className="drawer-title">Architecture Comparison</h2>
              </div>
              <button
                type="button"
                className="origin-trigger-btn"
                onClick={() => setShowCompare(false)}
                aria-label="Close comparison"
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>
            <div className="compare-grid">
              {selectedItems.map((item) => (
                <div key={item.id} className="compare-col">
                  <div className="compare-stripe" style={{ background: item.gradient }} />
                  <span className="project-tag" style={{ color: item.accent }}>{item.badge}</span>
                  <h3 className="project-title" style={{ margin: 0 }}>{item.shortTitle}</h3>
                  <p className="project-desc" style={{ marginBottom: 4 }}>{item.description}</p>
                  <span className="drawer-label" style={{ marginBottom: 2 }}>Architecture</span>
                  <div className="project-arch-line" style={{ marginBottom: 4 }}>{item.architecture}</div>
                  <span className="drawer-label" style={{ marginBottom: 2 }}>Stack</span>
                  <div className="project-tech-row" style={{ marginBottom: 6 }}>
                    {item.tech.map((t) => <span key={t} className="tech-chip">{t}</span>)}
                  </div>
                  <a
                    href={item.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inspect-link"
                    style={{ color: item.accent, marginTop: 'auto', textDecoration: 'none' }}
                  >
                    <i className="fa-brands fa-github"></i> View Repository
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* Spacious Centered Tabbed Case-Study Modal (portal-mounted with sticky header/footer) */}
      <ProjectCaseStudyModal
        project={selected}
        projects={filtered.length > 0 ? filtered : initialProjects}
        isStacked={selected ? selectedIds.includes(selected.id) : false}
        copied={selected ? copiedId === `modal-${selected.id}` : false}
        onClose={() =>
          runCardViewTransition({
            cardId: selected?.id,
            opening: false,
            update: () => setSelected(null)
          })
        }
        onSelectProject={(nextProj) => setSelected(nextProj)}
        onToggleStack={(id, el) => toggleSelect(id, el)}
        onCopyUrl={(e, url, key) => copyRepo(e, url, key)}
      />
    </div>
  )
}
