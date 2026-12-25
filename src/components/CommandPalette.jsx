import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { certifications, educations, experiences, skillCategories } from '../data/portfolioData'
import { fadeBackdrop, lockBodyScroll, playIconBlobEnter, playIconBlobExit, unlockBodyScroll } from './originMotion'

export function CommandPalette({
  isOpen,
  onClose,
  navigate,
  isDark,
  onToggleTheme,
  onEnterDomain,
  onOpenPortal,
  onCopyEmail,
  projects
}) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const [mounted, setMounted] = useState(isOpen)
  const inputRef = useRef(null)
  const cardRef = useRef(null)
  const overlayRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      setMounted(true)
    } else if (mounted && cardRef.current) {
      if (overlayRef.current) {
        overlayRef.current.style.pointerEvents = 'none'
        fadeBackdrop(overlayRef.current, 'out', 340)
      }
      playIconBlobExit(cardRef.current, '.util-cmd-btn', () => setMounted(false))
    } else {
      setMounted(false)
    }
  }, [isOpen]) // eslint-disable-line react-hooks/exhaustive-deps

  useLayoutEffect(() => {
    if (mounted && isOpen && cardRef.current) {
      if (overlayRef.current) {
        overlayRef.current.style.pointerEvents = ''
        fadeBackdrop(overlayRef.current, 'in', 280)
      }
      playIconBlobEnter(cardRef.current, '.util-cmd-btn')
    }
  }, [mounted, isOpen])

  const commands = useMemo(() => {
    const base = [
      { id: 'r-home', group: 'Pages', icon: 'fa-solid fa-house', label: 'Overview', keywords: 'home main portfolio', action: () => navigate('/') },
      { id: 'r-work', group: 'Pages', icon: 'fa-solid fa-cubes', label: 'Projects & Case Studies', keywords: 'work repos github systems', action: () => navigate('/work') },
      { id: 'r-exp', group: 'Pages', icon: 'fa-solid fa-briefcase', label: 'Experience', keywords: 'growthaxl career job role', action: () => navigate('/experience') },
      { id: 'r-cap', group: 'Pages', icon: 'fa-solid fa-layer-group', label: 'Skills & Credentials', keywords: 'capabilities tech stack education certs', action: () => navigate('/capabilities') },
      { id: 'r-contact', group: 'Pages', icon: 'fa-solid fa-paper-plane', label: 'Contact', keywords: 'email phone hire message', action: () => navigate('/contact') },
      { id: 'r-portal', group: 'Pages', icon: 'fa-solid fa-compass', label: 'Interactive Lab', keywords: 'portal gateway effects lab', action: onOpenPortal },
      { id: 'act-resume', group: 'Actions', icon: 'fa-solid fa-file-arrow-down', label: 'Download Resume (PDF)', keywords: 'cv pdf download', action: () => { const a = document.createElement('a'); a.href = '/Kranthi_Bachali_Resume.pdf'; a.download = 'Kranthi_Bachali_Resume.pdf'; document.body.appendChild(a); a.click(); a.remove() } },
      { id: 'act-theme', group: 'Actions', icon: isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon', label: `Switch to ${isDark ? 'Light' : 'Dark'} Mode`, keywords: 'theme appearance color mode', action: onToggleTheme },
      { id: 'act-email', group: 'Actions', icon: 'fa-regular fa-copy', label: 'Copy Email Address', keywords: 'gmail kranthikumarss28@gmail.com', action: onCopyEmail },
      { id: 'act-domain', group: 'Actions', icon: 'fa-solid fa-infinity', label: 'Open Domain World', keywords: 'anime multiverse arena game', action: onEnterDomain },
      { id: 'ext-gh', group: 'External', icon: 'fa-brands fa-github', label: 'GitHub (@Kranthii13)', keywords: 'code profile repos', action: () => window.open('https://github.com/Kranthii13', '_blank', 'noopener,noreferrer') },
      { id: 'ext-li', group: 'External', icon: 'fa-brands fa-linkedin', label: 'LinkedIn', keywords: 'profile social connect', action: () => window.open('https://linkedin.com/in/kranthi-bachali13', '_blank', 'noopener,noreferrer') }
    ]

    const projectItems = projects.map((p) => ({
      id: `p-${p.id}`,
      group: 'Projects',
      icon: 'fa-regular fa-file-code',
      label: `${p.shortTitle} — ${p.tag}`,
      keywords: [p.title, p.description, p.architecture, p.category, ...(p.tech || [])].join(' '),
      action: () => navigate('/work', { projectId: p.id })
    }))

    const expItems = experiences.flatMap((exp) =>
      exp.highlights.map((h) => ({
        id: `exp-${h.id}`,
        group: 'Experience',
        icon: 'fa-solid fa-briefcase',
        label: `${h.project} (${exp.company})`,
        keywords: [h.tag, ...(h.metrics || []), ...(h.flow || []), ...(h.points || [])].join(' '),
        action: () => navigate('/experience')
      }))
    )

    const skillItems = skillCategories.map((cat) => ({
      id: `sk-${cat.id}`,
      group: 'Skills',
      icon: cat.icon,
      label: cat.title,
      keywords: [cat.subtitle, ...(cat.core || []), ...(cat.integrated || []), ...(cat.skills || [])].join(' '),
      action: () => navigate('/capabilities')
    }))

    const credItems = [
      ...educations.map((e) => ({
        id: `edu-${e.degree}`,
        group: 'Credentials',
        icon: 'fa-solid fa-graduation-cap',
        label: `${e.degree} — ${e.major} (${e.institution})`,
        keywords: `${e.period} ${e.grade}`,
        action: () => navigate('/capabilities')
      })),
      ...certifications.map((c) => ({
        id: `cert-${c.name}`,
        group: 'Credentials',
        icon: 'fa-solid fa-certificate',
        label: `${c.name} — ${c.issuer}`,
        keywords: 'certificate verified',
        action: () => navigate('/capabilities')
      }))
    ]

    return [...base, ...projectItems, ...expItems, ...skillItems, ...credItems]
  }, [isDark, navigate, onCopyEmail, onEnterDomain, onOpenPortal, onToggleTheme, projects])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return commands.filter((c) => c.group === 'Pages' || c.group === 'Actions' || c.group === 'Projects')
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q) ||
        (c.keywords && c.keywords.toLowerCase().includes(q))
    )
  }, [commands, query])

  useEffect(() => {
    if (!mounted) return
    lockBodyScroll()
    return () => unlockBodyScroll()
  }, [mounted])

  useEffect(() => {
    if (!isOpen) return
    setQuery('')
    setActiveIndex(0)
    requestAnimationFrame(() => inputRef.current?.focus({ preventScroll: true }))
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        onClose()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setActiveIndex((prev) => (prev + 1) % Math.max(filtered.length, 1))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setActiveIndex((prev) => (prev - 1 + Math.max(filtered.length, 1)) % Math.max(filtered.length, 1))
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault()
        filtered[activeIndex].action()
        onClose()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [activeIndex, filtered, isOpen, onClose])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  if (!mounted) return null

  const grouped = filtered.reduce((acc, item, idx) => {
    if (!acc[item.group]) acc[item.group] = []
    acc[item.group].push({ ...item, flatIndex: idx })
    return acc
  }, {})

  return createPortal(
    <div
      ref={overlayRef}
      className="cmd-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.()
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Global search"
    >
      <div ref={cardRef} className="cmd-modal kb-waapi-origin" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-search-row">
          <i className="fa-solid fa-magnifying-glass cmd-icon"></i>
          <input
            ref={inputRef}
            type="text"
            className="cmd-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, skills, tech stack, experience, pages..."
          />
          {query && (
            <button
              type="button"
              className="cmd-esc"
              onClick={() => {
                setQuery('')
                inputRef.current?.focus({ preventScroll: true })
              }}
            >
              Clear
            </button>
          )}
          <button
            type="button"
            className="cmd-esc"
            onClick={(e) => {
              e.stopPropagation()
              onClose?.()
            }}
          >
            ESC
          </button>
        </div>

        <div className="cmd-list">
          {filtered.length === 0 ? (
            <div className="cmd-empty">No results for “{query}”</div>
          ) : (
            Object.entries(grouped).map(([group, items]) => (
              <div key={group}>
                <div className="cmd-group-label">{group}</div>
                {items.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`cmd-item ${item.flatIndex === activeIndex ? 'active' : ''}`}
                    onMouseEnter={() => setActiveIndex(item.flatIndex)}
                    onClick={() => {
                      item.action()
                      onClose()
                    }}
                  >
                    <i className={item.icon}></i>
                    <span>{item.label}</span>
                    <span className="cmd-return">↵</span>
                  </button>
                ))}
              </div>
            ))
          )}
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '9px 16px',
            borderTop: '1px solid var(--border-subtle)',
            fontFamily: 'var(--font-mono)',
            fontSize: '10.5px',
            color: 'var(--text-muted)'
          }}
        >
          <span>{filtered.length} {filtered.length === 1 ? 'result' : 'results'}</span>
          <span>↑↓ navigate • ↵ open • ESC close</span>
        </div>
      </div>
    </div>,
    document.body
  )
}
