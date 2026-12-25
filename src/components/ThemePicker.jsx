import { useEffect, useRef, useState } from 'react'

export const PRIMARY_THEME = {
  id: 'blue',
  label: 'Blue',
  swatch: '#0071e3',
  grad: '#0071e3'
}

export const EXTRA_THEMES = [
  { id: 'midnight', label: 'Cyan Mint', swatch: '#a5f3fc', grad: '#a5f3fc' },
  { id: 'matte', label: 'Matte Black', swatch: '#1c1c1c', grad: '#1c1c1c' },
  { id: 'black', label: 'Pure Black', swatch: '#000000', grad: '#000000' },
  { id: 'emerald', label: 'Emerald', swatch: '#86efac', grad: '#86efac' },
  { id: 'crimson', label: 'Crimson', swatch: '#fda4af', grad: '#fda4af' },
  { id: 'gold', label: 'Gold', swatch: '#f3dfb0', grad: '#f3dfb0' }
]

export const COLOR_THEMES = [PRIMARY_THEME, ...EXTRA_THEMES]

export function ThemePicker({ theme, onSelect, gridCols = 3, onChangeGridCols }) {
  const [open, setOpen] = useState(false)
  const [showMore, setShowMore] = useState(false)
  const wrapRef = useRef(null)
  const current = COLOR_THEMES.find((t) => t.id === theme) || PRIMARY_THEME

  useEffect(() => {
    if (!open) return
    const onDoc = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false)
        setShowMore(false)
      }
    }
    const onEsc = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        setShowMore(false)
      }
    }
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onEsc)
    return () => {
      document.removeEventListener('mousedown', onDoc)
      document.removeEventListener('keydown', onEsc)
    }
  }, [open])

  const pick = (id, el) => {
    onSelect(id, el)
    setOpen(false)
    setShowMore(false)
  }

  return (
    <div className="tp-wrap" ref={wrapRef}>
      <button
        type="button"
        className={`tp-trigger ${open ? 'open' : ''}`}
        onClick={() => setOpen((o) => !o)}
        title="Appearance"
        aria-label="Switch color theme"
        aria-expanded={open}
      >
        <span className="tp-dot" style={{ background: current.grad }} />
        <i className="fa-solid fa-palette"></i>
      </button>

      <div className={`tp-popover ${open ? 'open' : ''}`} role="menu" aria-hidden={!open}>
        <span className="tp-head">Appearance</span>

        <button
          type="button"
          role="menuitemradio"
          aria-checked={theme === PRIMARY_THEME.id}
          className={`tp-option ${theme === PRIMARY_THEME.id ? 'active' : ''}`}
          onClick={(e) => pick(PRIMARY_THEME.id, e.currentTarget)}
        >
          <span className="tp-swatch" style={{ background: PRIMARY_THEME.grad }} />
          <span className="tp-name">Default · Blue</span>
          {theme === PRIMARY_THEME.id && <i className="fa-solid fa-check tp-check"></i>}
        </button>

        <button
          type="button"
          className="tp-option tp-more-toggle"
          onClick={() => setShowMore((m) => !m)}
          aria-expanded={showMore}
        >
          <span className="tp-name" style={{ fontSize: 12, color: 'var(--text-muted)' }}>
            More themes
          </span>
          <i
            className={`fa-solid fa-chevron-${showMore ? 'down' : 'right'}`}
            style={{ marginLeft: 'auto', fontSize: 10, color: 'var(--text-muted)' }}
          ></i>
        </button>

        {showMore && (
          <div className="tp-more-list">
            {EXTRA_THEMES.map((t) => (
              <button
                key={t.id}
                type="button"
                role="menuitemradio"
                aria-checked={theme === t.id}
                className={`tp-option ${theme === t.id ? 'active' : ''}`}
                onClick={(e) => pick(t.id, e.currentTarget)}
              >
                <span className="tp-swatch" style={{ background: t.grad }} />
                <span className="tp-name">{t.label}</span>
                {theme === t.id && <i className="fa-solid fa-check tp-check"></i>}
              </button>
            ))}
          </div>
        )}

        {onChangeGridCols && (
          <div className="tp-layout-section">
            <span className="tp-head tp-head-sub">Cards per row</span>
            <div className="tp-cols-row" role="group" aria-label="Cards per row">
              {[2, 3].map((cols) => (
                <button
                  key={cols}
                  type="button"
                  className={`tp-col-btn ${gridCols === cols ? 'active' : ''}`}
                  aria-pressed={gridCols === cols}
                  onClick={() => onChangeGridCols(cols)}
                >
                  <span className={`vc-mini-grid cols-${cols}`} aria-hidden="true">
                    {Array.from({ length: cols }).map((_, idx) => <span key={idx} />)}
                  </span>
                  <span>{cols} / row</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
