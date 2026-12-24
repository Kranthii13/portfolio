import { useEffect, useRef, useState } from 'react'

export const COLOR_THEMES = [
  { id: 'gold', label: 'Gold', swatch: '#d4af63', grad: 'linear-gradient(135deg, #c29542, #e4c98a)' },
  { id: 'midnight', label: 'Sapphire', swatch: '#60a5fa', grad: 'linear-gradient(135deg, #1d4ed8, #4f46e5)' },
  { id: 'emerald', label: 'Emerald', swatch: '#34d399', grad: 'linear-gradient(135deg, #047857, #0f766e)' },
  { id: 'crimson', label: 'Crimson', swatch: '#fb7185', grad: 'linear-gradient(135deg, #9f1239, #be123c)' }
]

export function ThemePicker({ theme, onSelect }) {
  const [open, setOpen] = useState(false)
  const wrapRef = useRef(null)
  const current = COLOR_THEMES.find((t) => t.id === theme) || COLOR_THEMES[0]

  useEffect(() => {
    if (!open) return
    const onDoc = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false)
    }
    const onEsc = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onEsc)
    return () => {
      document.removeEventListener('mousedown', onDoc)
      document.removeEventListener('keydown', onEsc)
    }
  }, [open])

  return (
    <div className="tp-wrap" ref={wrapRef}>
      <button
        type="button"
        className={`tp-trigger ${open ? 'open' : ''}`}
        onClick={() => setOpen((o) => !o)}
        title="Switch Color Theme"
        aria-label="Switch color theme"
        aria-expanded={open}
      >
        <span className="tp-dot" style={{ background: current.grad }} />
        <i className="fa-solid fa-palette"></i>
      </button>

      <div className={`tp-popover ${open ? 'open' : ''}`} role="menu" aria-hidden={!open}>
        <span className="tp-head">Color Theme</span>
        {COLOR_THEMES.map((t) => (
          <button
            key={t.id}
            type="button"
            role="menuitemradio"
            aria-checked={theme === t.id}
            className={`tp-option ${theme === t.id ? 'active' : ''}`}
            onClick={(e) => {
              onSelect(t.id, e.currentTarget)
              setOpen(false)
            }}
          >
            <span className="tp-swatch" style={{ background: t.grad }} />
            <span className="tp-name">{t.label}</span>
            {theme === t.id && <i className="fa-solid fa-check tp-check"></i>}
          </button>
        ))}
      </div>
    </div>
  )
}
