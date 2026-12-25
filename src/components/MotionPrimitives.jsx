import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'

const DECODE_GLYPHS = '01/_#<>{}[]*+=-~ABCDEFXYZ'

/**
 * TextDecode — scrambles glyphs left-to-right and snaps into crisp text
 * on mount and optionally on hover.
 */
export function TextDecode({
  text,
  className = '',
  speed = 26,
  replayOnHover = true,
  delay = 0
}) {
  const [display, setDisplay] = useState(text)
  const timerRef = useRef(null)
  const delayRef = useRef(null)

  const runDecode = useCallback(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(text)
      return
    }
    if (timerRef.current) clearInterval(timerRef.current)
    let iteration = 0
    const len = text.length

    timerRef.current = setInterval(() => {
      let out = ''
      for (let i = 0; i < len; i++) {
        const ch = text[i]
        if (ch === ' ' || ch === '\n') {
          out += ch
        } else if (i < iteration) {
          out += ch
        } else {
          out += DECODE_GLYPHS[Math.floor(Math.random() * DECODE_GLYPHS.length)]
        }
      }
      setDisplay(out)
      iteration += Math.max(0.45, len / 26)
      if (iteration >= len) {
        setDisplay(text)
        clearInterval(timerRef.current)
      }
    }, speed)
  }, [speed, text])

  useEffect(() => {
    delayRef.current = setTimeout(runDecode, delay)
    return () => {
      if (delayRef.current) clearTimeout(delayRef.current)
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [delay, runDecode])

  return (
    <span
      className={`text-decode ${className}`}
      onMouseEnter={replayOnHover ? runDecode : undefined}
    >
      {display}
    </span>
  )
}

/**
 * triggerThemeWipe — executes an origin-anchored circular dark/light mode wipe
 * using the View Transitions API with a smooth fallback.
 */
export function triggerThemeWipe(originEl, nextIsDark, setIsDark, options = {}) {
  const rect = originEl?.getBoundingClientRect()
  const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 60
  const y = rect ? rect.top + rect.height / 2 : 36
  const endRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  )

  const applyTheme = () => {
    if (options.nextTheme) {
      document.documentElement.setAttribute('data-theme', options.nextTheme)
    }
    document.documentElement.classList.toggle('dark', nextIsDark)
    setIsDark(nextIsDark)
    options.onApply?.()
  }

  if (
    typeof document.startViewTransition === 'function' &&
    !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  ) {
    document.documentElement.style.setProperty('--wipe-x', `${x}px`)
    document.documentElement.style.setProperty('--wipe-y', `${y}px`)
    document.documentElement.style.setProperty('--wipe-r', `${endRadius}px`)
    const transition = document.startViewTransition(applyTheme)
    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`
          ]
        },
        {
          duration: 580,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          pseudoElement: '::view-transition-new(root)'
        }
      )
    }).catch(() => {})
    return
  }

  // Smooth circular wipe fallback overlay
  const wipe = document.createElement('div')
  wipe.className = 'theme-wipe-fallback'
  wipe.style.setProperty('--wipe-x', `${x}px`)
  wipe.style.setProperty('--wipe-y', `${y}px`)
  wipe.style.background = options.wipeColor || (nextIsDark ? '#060811' : '#f4f6fa')
  document.body.appendChild(wipe)
  requestAnimationFrame(() => {
    wipe.style.clipPath = `circle(${endRadius}px at ${x}px ${y}px)`
  })
  setTimeout(() => {
    applyTheme()
    wipe.style.opacity = '0'
    setTimeout(() => wipe.remove(), 260)
  }, 340)
}

/**
 * MagneticButton — subtly pulls toward cursor with inner-label parallax
 * and rebounds smoothly with spring damping.
 */
export function MagneticButton({
  children,
  className = '',
  strength = 0.28,
  as: Tag = 'button',
  ...props
}) {
  const wrapRef = useRef(null)
  const innerRef = useRef(null)
  const rafRef = useRef(null)

  const handleMove = (e) => {
    const el = wrapRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const dx = e.clientX - (rect.left + rect.width / 2)
    const dy = e.clientY - (rect.top + rect.height / 2)
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(() => {
      el.style.transition = 'transform 0.14s cubic-bezier(0.22, 1, 0.36, 1)'
      el.style.transform = `translate3d(${(dx * strength).toFixed(2)}px, ${(dy * strength).toFixed(2)}px, 0)`
      if (innerRef.current) {
        innerRef.current.style.transition = 'transform 0.14s cubic-bezier(0.22, 1, 0.36, 1)'
        innerRef.current.style.transform = `translate3d(${(dx * strength * 0.45).toFixed(2)}px, ${(dy * strength * 0.45).toFixed(2)}px, 0)`
      }
    })
  }

  const handleLeave = () => {
    const el = wrapRef.current
    if (!el) return
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    el.style.transition = 'transform 0.55s cubic-bezier(0.34, 1.56, 0.64, 1)'
    el.style.transform = 'translate3d(0, 0, 0)'
    if (innerRef.current) {
      innerRef.current.style.transition = 'transform 0.55s cubic-bezier(0.34, 1.56, 0.64, 1)'
      innerRef.current.style.transform = 'translate3d(0, 0, 0)'
    }
  }

  return (
    <Tag
      ref={wrapRef}
      className={`magnetic-btn ${className}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      {...props}
    >
      <span ref={innerRef} className="magnetic-inner">
        {children}
      </span>
    </Tag>
  )
}

/**
 * VelocityTilt — combines cursor-tracking 1px spotlight border rim +
 * REAL pointer-velocity (vx, vy) inertia tilt + directional glass sheen.
 */
const isTouchInput = (e) =>
  e?.pointerType === 'touch' ||
  (e?.pointerType !== 'mouse' &&
    typeof window !== 'undefined' &&
    window.matchMedia?.('(hover: none), (pointer: coarse)').matches)

export function VelocityTilt({
  children,
  className = '',
  accent = 'var(--accent)',
  maxDeg = 6.5,
  onClick,
  as: Tag = 'div',
  style = {},
  ...props
}) {
  const cardRef = useRef(null)
  const lastRef = useRef({ x: 0, y: 0, t: 0 })
  const velRef = useRef({ rx: 0, ry: 0 })
  const rafRef = useRef(null)
  const activeRef = useRef(false)

  useEffect(() => () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
  }, [])

  const step = () => {
    const el = cardRef.current
    if (!el) return
    el.style.transform = `perspective(1100px) rotateX(${velRef.current.rx.toFixed(2)}deg) rotateY(${velRef.current.ry.toFixed(2)}deg)`
    velRef.current.rx *= 0.84
    velRef.current.ry *= 0.84
    if (Math.abs(velRef.current.rx) > 0.04 || Math.abs(velRef.current.ry) > 0.04) {
      rafRef.current = requestAnimationFrame(step)
    } else {
      velRef.current = { rx: 0, ry: 0 }
      el.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg)'
      activeRef.current = false
    }
  }

  const onMove = (e) => {
    if (isTouchInput(e)) return
    const el = cardRef.current
    if (!el) return
    const now = performance.now()
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    el.style.setProperty('--my', `${e.clientY - rect.top}px`)
    el.style.setProperty('--spot-opacity', '1')

    if (lastRef.current.t > 0) {
      const dt = Math.max(now - lastRef.current.t, 8)
      const vx = (e.clientX - lastRef.current.x) / dt
      const vy = (e.clientY - lastRef.current.y) / dt
      velRef.current.rx = velRef.current.rx * 0.45 + Math.max(-maxDeg, Math.min(maxDeg, -vy * 4.8)) * 0.55
      velRef.current.ry = velRef.current.ry * 0.45 + Math.max(-maxDeg, Math.min(maxDeg, vx * 4.8)) * 0.55
      if (!activeRef.current) {
        activeRef.current = true
        rafRef.current = requestAnimationFrame(step)
      }
    }
    lastRef.current = { x: e.clientX, y: e.clientY, t: now }
  }

  const onLeave = () => {
    lastRef.current = { x: 0, y: 0, t: 0 }
    cardRef.current?.style.setProperty('--spot-opacity', '0')
    if (!activeRef.current) {
      activeRef.current = true
      rafRef.current = requestAnimationFrame(step)
    }
  }

  return (
    <Tag
      ref={cardRef}
      className={`spotlight-card velocity-card ${className}`}
      style={{ '--card-accent': accent, ...style }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      onClick={onClick}
      {...props}
    >
      <div className="spotlight-border" aria-hidden="true" />
      <div className="spotlight-sheen" aria-hidden="true" />
      <div className="spotlight-content">{children}</div>
    </Tag>
  )
}

/**
 * DragLift — tactile free-drag card that physically lifts on grab (scale + deep shadow +
 * velocity lean), emits onDropReorder when dropped over a sibling, or springs cleanly back.
 */
export function DragLift({
  children,
  className = '',
  accent = 'var(--accent)',
  dragId,
  onClick,
  onReorder,
  style = {},
  ...props
}) {
  const ref = useRef(null)
  const dragRef = useRef({
    active: false,
    touchTap: false,
    moved: false,
    startX: 0,
    startY: 0,
    lastX: 0
  })

  const onPointerDown = (e) => {
    // Do not start drag on buttons/links inside card unless it's the drag handle
    const isInteractive = e.target.closest('a, button:not(.drag-handle-btn)')
    if (isInteractive) return

    if (isTouchInput(e)) {
      // Never capture or move cards on touch devices so page scrolling stays native
      dragRef.current = {
        active: false,
        touchTap: true,
        moved: false,
        startX: e.clientX,
        startY: e.clientY,
        lastX: e.clientX
      }
      return
    }

    if (e.button !== 0) return

    const el = ref.current
    if (!el) return
    el.setPointerCapture?.(e.pointerId)
    dragRef.current = {
      active: true,
      touchTap: false,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX
    }
    el.style.transition = 'box-shadow 0.2s ease, border-color 0.2s ease'
    el.classList.add('is-lifted')
  }

  const onPointerMove = (e) => {
    const el = ref.current
    if (!el) return

    if (isTouchInput(e)) {
      if (dragRef.current.touchTap) {
        const dx = e.clientX - dragRef.current.startX
        const dy = e.clientY - dragRef.current.startY
        if (Math.hypot(dx, dy) > 10) dragRef.current.moved = true
      }
      return
    }

    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    el.style.setProperty('--my', `${e.clientY - rect.top}px`)
    el.style.setProperty('--spot-opacity', '1')

    if (!dragRef.current.active) return
    const dx = e.clientX - dragRef.current.startX
    const dy = e.clientY - dragRef.current.startY
    const vx = e.clientX - dragRef.current.lastX
    dragRef.current.lastX = e.clientX
    if (Math.hypot(dx, dy) > 6) dragRef.current.moved = true

    const tilt = Math.max(-7, Math.min(7, vx * 0.65))
    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(1.035) rotate(${tilt.toFixed(2)}deg)`
  }

  const finishDrag = (e) => {
    const el = ref.current
    if (!el) return
    const isCancel = e.type === 'pointercancel'

    if (dragRef.current.touchTap) {
      const wasMoved = dragRef.current.moved
      dragRef.current.touchTap = false
      if (!isCancel && !wasMoved && onClick) {
        onClick(el)
      }
      return
    }

    if (!dragRef.current.active) return
    const wasMoved = dragRef.current.moved
    dragRef.current.active = false
    el.classList.remove('is-lifted')

    // Check drop target sibling for reorder
    if (!isCancel && wasMoved && onReorder && dragId != null) {
      el.style.visibility = 'hidden'
      const target = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-drag-id]')
      el.style.visibility = 'visible'
      const targetId = target?.getAttribute('data-drag-id')
      if (targetId && targetId !== String(dragId)) {
        onReorder(dragId, Number(targetId))
      }
    }

    el.style.transition = 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.35s ease'
    el.style.transform = 'translate3d(0, 0, 0) scale(1) rotate(0deg)'

    if (!isCancel && !wasMoved && onClick) {
      onClick(el)
    }
  }

  return (
    <div
      ref={ref}
      data-drag-id={dragId}
      className={`spotlight-card drag-lift-card ${className}`}
      style={{ '--card-accent': accent, ...style }}
      {...props}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={finishDrag}
      onPointerCancel={finishDrag}
      onPointerLeave={() => {
        if (!dragRef.current.active) {
          ref.current?.style.setProperty('--spot-opacity', '0')
        }
      }}
    >
      <div className="spotlight-border" aria-hidden="true" />
      <div className="spotlight-sheen" aria-hidden="true" />
      <div className="spotlight-content">{children}</div>
    </div>
  )
}

/**
 * GlidingTabs — segmented pill control with ResizeObserver-measured sliding capsule.
 */
export function GlidingTabs({
  items,
  value,
  onChange,
  className = '',
  size = 'md',
  ariaLabel = 'Tabs'
}) {
  const barRef = useRef(null)
  const itemRefs = useRef({})
  const [pill, setPill] = useState({ x: 0, w: 0, ready: false })

  useLayoutEffect(() => {
    const measure = () => {
      const btn = itemRefs.current[value]
      const bar = barRef.current
      if (!btn || !bar) return
      // Use offsetLeft/offsetWidth so CSS 3D tilt transforms & scrollLeft never skew the pill
      setPill({
        x: btn.offsetLeft,
        w: btn.offsetWidth,
        ready: btn.offsetWidth > 0
      })
    }
    measure()
    const raf = requestAnimationFrame(measure)
    const ro = new ResizeObserver(measure)
    if (barRef.current) ro.observe(barRef.current)
    window.addEventListener('resize', measure)
    document.fonts?.ready?.then(measure).catch(() => {})
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [value, items])

  return (
    <div
      ref={barRef}
      className={`gliding-tabs gliding-${size} ${className}`}
      role="tablist"
      aria-label={ariaLabel}
    >
      <span
        className={`gliding-pill ${pill.ready ? 'ready' : ''}`}
        style={{
          transform: `translate3d(${pill.x}px, 0, 0)`,
          width: `${pill.w}px`
        }}
        aria-hidden="true"
      />
      {items.map((item) => {
        const isActive = item.value === value
        return (
          <button
            key={item.value}
            ref={(el) => { itemRefs.current[item.value] = el }}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`gliding-tab-btn ${isActive ? 'active' : ''}`}
            onClick={() => onChange(item.value)}
          >
            <span>{item.label}</span>
            {typeof item.count === 'number' && (
              <span className="gliding-count">{item.count}</span>
            )}
          </button>
        )
      })}
    </div>
  )
}

/**
 * ToggleSquash — tactile theme switch with elastic horizontal squash & Dark Mode Wipe trigger.
 */
export function ToggleSquash({ checked, onToggle, ariaLabel = 'Toggle dark mode' }) {
  const [squashing, setSquashing] = useState(false)
  const btnRef = useRef(null)

  const handleClick = () => {
    setSquashing(true)
    onToggle(btnRef.current)
    setTimeout(() => setSquashing(false), 340)
  }

  return (
    <button
      ref={btnRef}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      title={checked ? 'Switch to light mode (wipe)' : 'Switch to dark mode (wipe)'}
      className={`squash-toggle ${checked ? 'is-dark' : 'is-light'} ${squashing ? 'squashing' : ''}`}
      onClick={handleClick}
    >
      <span className="squash-track-icons" aria-hidden="true">
        <i className="fa-solid fa-sun"></i>
        <i className="fa-solid fa-moon"></i>
      </span>
      <span className="squash-thumb">
        <i className={checked ? 'fa-solid fa-moon' : 'fa-solid fa-sun'}></i>
      </span>
    </button>
  )
}

/**
 * SearchExpand — compact circular trigger that smoothly expands into a live filter input.
 */
export function SearchExpand({
  value,
  onChange,
  placeholder = 'Search systems, stack...',
  className = ''
}) {
  const [open, setOpen] = useState(Boolean(value))
  const inputRef = useRef(null)

  const openSearch = () => {
    setOpen(true)
    setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 60)
  }

  return (
    <div className={`search-expand ${open ? 'is-open' : ''} ${className}`}>
      <button
        type="button"
        className="search-expand-trigger"
        onClick={openSearch}
        aria-label="Open search"
        title="Search"
      >
        <i className="fa-solid fa-magnifying-glass"></i>
      </button>
      <input
        ref={inputRef}
        type="text"
        className="search-expand-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={() => { if (!value.trim()) setOpen(false) }}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            onChange('')
            setOpen(false)
            inputRef.current?.blur()
          }
        }}
        placeholder={placeholder}
        tabIndex={open ? 0 : -1}
      />
      {value && open && (
        <button
          type="button"
          className="search-expand-clear"
          onMouseDown={(e) => {
            e.preventDefault()
            onChange('')
            inputRef.current?.focus({ preventScroll: true })
          }}
          aria-label="Clear search"
        >
          <i className="fa-solid fa-xmark"></i>
        </button>
      )}
    </div>
  )
}

/**
 * OriginMenu — popover anchored directly to the corner origin of its trigger.
 */
export function OriginMenu({ trigger, items, align = 'right', className = '' }) {
  const [open, setOpen] = useState(false)
  const wrapRef = useRef(null)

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
    <div className={`origin-menu-wrap ${className}`} ref={wrapRef}>
      <button
        type="button"
        className={`origin-trigger-btn ${open ? 'open' : ''}`}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="menu"
      >
        {trigger}
      </button>

      <div
        className={`origin-popover align-${align} ${open ? 'open' : ''}`}
        role="menu"
        aria-hidden={!open}
      >
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            role="menuitem"
            className="origin-menu-item"
            tabIndex={open ? 0 : -1}
            onClick={() => {
              item.onClick()
              setOpen(false)
            }}
          >
            <span className="origin-item-icon"><i className={item.icon}></i></span>
            <span className="origin-item-copy">
              <span className="origin-item-label">{item.label}</span>
              {item.meta && <span className="origin-item-meta">{item.meta}</span>}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}

/**
 * PageSkeleton — silky shimmer frame displayed briefly during route handoff.
 */
export function PageSkeleton({ variant = 'default' }) {
  return (
    <div className={`skeleton-handoff skeleton-${variant}`} aria-hidden="true">
      <div className="skel-header">
        <div className="skel-line skel-eyebrow shimmer" />
        <div className="skel-line skel-title shimmer" />
        <div className="skel-line skel-sub shimmer" />
      </div>

      {variant === 'grid' ? (
        <div className="skel-grid-2">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="skel-card">
              <div className="skel-media shimmer" />
              <div className="skel-line skel-card-title shimmer" />
              <div className="skel-line skel-card-body shimmer" />
              <div className="skel-line skel-card-body short shimmer" />
            </div>
          ))}
        </div>
      ) : variant === 'split' ? (
        <div className="skel-split">
          <div className="skel-card tall shimmer" />
          <div className="skel-col">
            <div className="skel-card shimmer" />
            <div className="skel-card shimmer" />
          </div>
        </div>
      ) : (
        <div className="skel-grid-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="skel-card">
              <div className="skel-line skel-card-title shimmer" />
              <div className="skel-line skel-card-body shimmer" />
              <div className="skel-line skel-card-body short shimmer" />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
