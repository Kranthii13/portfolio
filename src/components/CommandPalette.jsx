import { useEffect, useMemo, useRef, useState } from 'react'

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
  const inputRef = useRef(null)

  const commands = useMemo(() => {
    const base = [
      { id: 'r-portal', group: 'Pages', icon: 'fa-solid fa-compass', label: 'Welcome Gateway (Choose Destination)', action: onOpenPortal },
      { id: 'r-home', group: 'Pages', icon: 'fa-solid fa-house', label: 'Overview', action: () => navigate('/') },
      { id: 'r-work', group: 'Pages', icon: 'fa-solid fa-cubes', label: 'Work & Case Studies', action: () => navigate('/work') },
      { id: 'r-exp', group: 'Pages', icon: 'fa-solid fa-briefcase', label: 'Experience', action: () => navigate('/experience') },
      { id: 'r-cap', group: 'Pages', icon: 'fa-solid fa-layer-group', label: 'Capabilities & Credentials', action: () => navigate('/capabilities') },
      { id: 'r-contact', group: 'Pages', icon: 'fa-solid fa-paper-plane', label: 'Contact', action: () => navigate('/contact') },
      { id: 'act-resume', group: 'Actions', icon: 'fa-solid fa-file-arrow-down', label: 'Download Resume (PDF)', action: () => { const a = document.createElement('a'); a.href = '/Kranthi_Bachali_Resume.pdf'; a.download = 'Kranthi_Bachali_Resume.pdf'; document.body.appendChild(a); a.click(); a.remove() } },
      { id: 'act-theme', group: 'Actions', icon: isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon', label: `Switch to ${isDark ? 'Light' : 'Dark'} Theme`, action: onToggleTheme },
      { id: 'act-email', group: 'Actions', icon: 'fa-regular fa-copy', label: 'Copy Email Address', action: onCopyEmail },
      { id: 'act-domain', group: 'Actions', icon: 'fa-solid fa-infinity', label: 'Enter Domain Expansion World', action: onEnterDomain },
      { id: 'ext-gh', group: 'External', icon: 'fa-brands fa-github', label: 'GitHub (@Kranthii13)', action: () => window.open('https://github.com/Kranthii13', '_blank', 'noopener,noreferrer') },
      { id: 'ext-li', group: 'External', icon: 'fa-brands fa-linkedin', label: 'LinkedIn', action: () => window.open('https://linkedin.com/in/kranthi-bachali13', '_blank', 'noopener,noreferrer') }
    ]

    const projectItems = projects.map((p) => ({
      id: `p-${p.id}`,
      group: 'Systems',
      icon: 'fa-regular fa-file-code',
      label: `${p.shortTitle} — ${p.tag}`,
      action: () => navigate('/work', { projectId: p.id })
    }))

    return [...base, ...projectItems]
  }, [isDark, navigate, onCopyEmail, onEnterDomain, onOpenPortal, onToggleTheme, projects])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return commands
    return commands.filter(
      (c) => c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q)
    )
  }, [commands, query])

  useEffect(() => {
    if (isOpen) {
      setQuery('')
      setActiveIndex(0)
      requestAnimationFrame(() => inputRef.current?.focus())
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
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

  if (!isOpen) return null

  const grouped = filtered.reduce((acc, item, idx) => {
    if (!acc[item.group]) acc[item.group] = []
    acc[item.group].push({ ...item, flatIndex: idx })
    return acc
  }, {})

  return (
    <div className="cmd-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label="Command palette">
      <div className="cmd-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-search-row">
          <i className="fa-solid fa-magnifying-glass cmd-icon"></i>
          <input
            ref={inputRef}
            type="text"
            className="cmd-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Navigate pages, inspect systems, or run an action..."
          />
          <button type="button" className="cmd-esc" onClick={onClose}>ESC</button>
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
      </div>
    </div>
  )
}
