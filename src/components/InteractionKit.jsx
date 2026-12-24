import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import './InteractionKit.css'

/**
 * 09. Particle burst feedback — lightweight fixed-position radial burst
 * anchored to any DOM element or viewport coordinates. Respects reduced motion.
 */
export function spawnParticleBurst(origin, options = {}) {
  if (typeof window === 'undefined') return
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return

  let x = window.innerWidth / 2
  let y = window.innerHeight / 2
  if (origin && typeof origin.getBoundingClientRect === 'function') {
    const r = origin.getBoundingClientRect()
    x = r.left + r.width / 2
    y = r.top + r.height / 2
  } else if (origin && typeof origin.x === 'number' && typeof origin.y === 'number') {
    x = origin.x
    y = origin.y
  }

  const rootStyles = getComputedStyle(document.documentElement)
  const accent = options.color || rootStyles.getPropertyValue('--accent').trim() || '#d4af63'
  const accent2 = rootStyles.getPropertyValue('--accent-3').trim() || '#f4f4f5'
  const count = options.count ?? 14
  const spread = options.spread ?? 64
  const palette = options.colors || [accent, accent2, '#ffffff']

  const host = document.createElement('div')
  host.className = 'ik-burst-host'
  host.style.left = `${x}px`
  host.style.top = `${y}px`
  host.setAttribute('aria-hidden', 'true')

  const ring = document.createElement('span')
  ring.className = 'ik-burst-ring'
  ring.style.borderColor = accent
  host.appendChild(ring)

  for (let i = 0; i < count; i++) {
    const p = document.createElement('span')
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35
    const dist = spread * (0.55 + Math.random() * 0.55)
    const size = 3 + Math.random() * 3.5
    p.className = 'ik-burst-dot'
    p.style.width = `${size}px`
    p.style.height = `${size}px`
    p.style.background = palette[i % palette.length]
    p.style.setProperty('--bx', `${(Math.cos(angle) * dist).toFixed(1)}px`)
    p.style.setProperty('--by', `${(Math.sin(angle) * dist).toFixed(1)}px`)
    p.style.animationDuration = `${420 + Math.round(Math.random() * 220)}ms`
    host.appendChild(p)
  }

  document.body.appendChild(host)
  setTimeout(() => host.remove(), 700)
}

/**
 * 05. Elastic overscroll — smooth rubber-band pull at top & bottom bounds
 * for both trackpad/wheel and touch gestures.
 */
export function ElasticOverscroll({ children, className = '' }) {
  const wrapRef = useRef(null)
  const pullRef = useRef(0)
  const resetTimerRef = useRef(null)
  const touchStartYRef = useRef(null)

  const applyPull = useCallback((val, animate = false) => {
    const el = wrapRef.current
    if (!el) return
    pullRef.current = val
    if (Math.abs(val) < 0.2) {
      el.style.transition = animate ? 'transform 0.45s cubic-bezier(0.22, 1.35, 0.36, 1)' : 'none'
      el.style.transform = ''
      return
    }
    el.style.transition = animate ? 'transform 0.55s cubic-bezier(0.22, 1.35, 0.36, 1)' : 'none'
    const stretch = 1 + Math.min(Math.abs(val) / 1400, 0.018)
    el.style.transform = `translate3d(0, ${val.toFixed(1)}px, 0) scaleY(${stretch.toFixed(4)})`
    el.style.transformOrigin = val >= 0 ? 'top center' : 'bottom center'
  }, [])

  const scheduleSnapBack = useCallback(() => {
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current)
    resetTimerRef.current = setTimeout(() => {
      if (Math.abs(pullRef.current) > 0.2) applyPull(0, true)
    }, 90)
  }, [applyPull])

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return

    const maxPull = 54
    const onWheel = (e) => {
      const y = window.scrollY
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
      const atTop = y <= 1 && e.deltaY < 0
      const atBottom = y >= maxScroll - 1 && e.deltaY > 0
      if (!atTop && !atBottom) {
        if (Math.abs(pullRef.current) > 0.5) applyPull(0, true)
        return
      }
      const next = pullRef.current - e.deltaY * 0.22
      const damped = Math.max(-maxPull, Math.min(maxPull, next))
      applyPull(damped, false)
      scheduleSnapBack()
    }

    const onTouchStart = (e) => {
      touchStartYRef.current = e.touches[0]?.clientY ?? null
    }

    const onTouchMove = (e) => {
      if (touchStartYRef.current === null) return
      const currY = e.touches[0]?.clientY ?? touchStartYRef.current
      const delta = currY - touchStartYRef.current
      const y = window.scrollY
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
      const pullingTop = y <= 1 && delta > 0
      const pullingBottom = y >= maxScroll - 1 && delta < 0
      if (pullingTop || pullingBottom) {
        const damped = Math.sign(delta) * Math.min(maxPull, Math.pow(Math.abs(delta), 0.72) * 1.4)
        applyPull(damped, false)
      }
    }

    const onTouchEnd = () => {
      touchStartYRef.current = null
      if (Math.abs(pullRef.current) > 0.2) applyPull(0, true)
    }

    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    window.addEventListener('touchend', onTouchEnd, { passive: true })
    return () => {
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current)
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('touchend', onTouchEnd)
    }
  }, [applyPull, scheduleSnapBack])

  return (
    <div ref={wrapRef} className={`ik-elastic-wrap ${className}`}>
      {children}
    </div>
  )
}

/**
 * 02. Connected progress indicators — step rail with animated connecting fill bar,
 * glowing active/completed nodes, and optional click navigation.
 */
export function ConnectedProgress({
  steps,
  activeIndex = 0,
  onStepClick,
  compact = false,
  className = '',
  ariaLabel = 'Progress steps'
}) {
  const pct = steps.length > 1 ? Math.max(0, Math.min(100, (activeIndex / (steps.length - 1)) * 100)) : 100

  return (
    <nav className={`ik-progress ${compact ? 'is-compact' : ''} ${className}`} aria-label={ariaLabel}>
      <div className="ik-progress-track" aria-hidden="true">
        <div className="ik-progress-fill" style={{ width: `${pct}%` }} />
      </div>
      <ol className="ik-progress-nodes">
        {steps.map((step, i) => {
          const done = i < activeIndex
          const active = i === activeIndex
          const clickable = typeof onStepClick === 'function'
          const content = (
            <>
              <span className="ik-node-dot">
                {done ? <i className="fa-solid fa-check"></i> : <span>{i + 1}</span>}
              </span>
              <span className="ik-node-label">{step.label}</span>
            </>
          )
          return (
            <li
              key={step.id || step.label}
              className={`ik-progress-item ${done ? 'is-done' : ''} ${active ? 'is-active' : ''}`}
              aria-current={active ? 'step' : undefined}
            >
              {clickable ? (
                <button
                  type="button"
                  className="ik-node-btn"
                  onClick={() => onStepClick(step, i)}
                >
                  {content}
                </button>
              ) : (
                <div className="ik-node-btn is-static">{content}</div>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

/**
 * 07. Hold-to-confirm — press and hold (pointer or Space/Enter) to fill the bar
 * and trigger an action with particle burst feedback. Releases snap cleanly back.
 */
export function HoldToConfirmButton({
  label,
  holdingLabel = 'Keep holding…',
  doneLabel = 'Confirmed',
  duration = 950,
  disabled = false,
  variant = 'primary',
  icon = 'fa-solid fa-arrow-right',
  onConfirm,
  className = ''
}) {
  const [progress, setProgress] = useState(0)
  const [holding, setHolding] = useState(false)
  const [confirmed, setConfirmed] = useState(false)
  const rafRef = useRef(null)
  const startRef = useRef(0)
  const btnRef = useRef(null)

  const cancelHold = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    rafRef.current = null
    setHolding(false)
    setProgress(0)
  }, [])

  const startHold = useCallback(() => {
    if (disabled || confirmed || holding) return
    setHolding(true)
    startRef.current = performance.now()

    const tick = (now) => {
      const p = Math.min((now - startRef.current) / duration, 1)
      setProgress(p)
      if (p >= 1) {
        rafRef.current = null
        setHolding(false)
        setConfirmed(true)
        spawnParticleBurst(btnRef.current, { count: 16, spread: 70 })
        onConfirm?.(btnRef.current)
        setTimeout(() => {
          setConfirmed(false)
          setProgress(0)
        }, 1600)
        return
      }
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
  }, [confirmed, disabled, duration, holding, onConfirm])

  useEffect(() => () => { if (rafRef.current) cancelAnimationFrame(rafRef.current) }, [])

  return (
    <button
      ref={btnRef}
      type="button"
      disabled={disabled}
      className={`ik-hold-btn variant-${variant} ${holding ? 'is-holding' : ''} ${confirmed ? 'is-confirmed' : ''} ${className}`}
      onPointerDown={(e) => {
        if (e.button !== 0 && e.pointerType === 'mouse') return
        startHold()
      }}
      onPointerUp={cancelHold}
      onPointerLeave={cancelHold}
      onPointerCancel={cancelHold}
      onKeyDown={(e) => {
        if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
          e.preventDefault()
          startHold()
        }
      }}
      onKeyUp={(e) => {
        if (e.key === ' ' || e.key === 'Enter') cancelHold()
      }}
      aria-label={`${label} (press and hold to confirm)`}
    >
      <span
        className="ik-hold-fill"
        style={{ transform: `scaleX(${confirmed ? 1 : progress})` }}
        aria-hidden="true"
      />
      <span className="ik-hold-content">
        <i className={confirmed ? 'fa-solid fa-check' : icon}></i>
        <span>{confirmed ? doneLabel : holding ? holdingLabel : label}</span>
        {!confirmed && (
          <span className="ik-hold-ring" aria-hidden="true">
            <svg viewBox="0 0 20 20">
              <circle cx="10" cy="10" r="8" className="ik-hr-track" />
              <circle
                cx="10"
                cy="10"
                r="8"
                className="ik-hr-fill"
                style={{ strokeDashoffset: `${50.26 * (1 - progress)}` }}
              />
            </svg>
          </span>
        )}
      </span>
    </button>
  )
}

/**
 * 06. Swipe-to-action — horizontal drag/touch wrapper revealing right/left action
 * trays with threshold snap and spring return. Cleanly differentiates tap vs swipe.
 */
export function SwipeActionCard({
  children,
  onSwipeRight,
  onSwipeLeft,
  rightLabel = 'Select',
  rightIcon = 'fa-solid fa-bookmark',
  leftLabel = 'Copy URL',
  leftIcon = 'fa-regular fa-clone',
  className = ''
}) {
  const [dx, setDx] = useState(0)
  const [dragging, setDragging] = useState(false)
  const startRef = useRef({ x: 0, y: 0, active: false, locked: null })
  const cardRef = useRef(null)
  const suppressedClickRef = useRef(false)
  const THRESHOLD = 84

  const onPointerDown = (e) => {
    if (e.target.closest('a, button, input, .no-swipe')) return
    startRef.current = { x: e.clientX, y: e.clientY, active: true, locked: null }
  }

  const onPointerMove = (e) => {
    if (!startRef.current.active) return
    const deltaX = e.clientX - startRef.current.x
    const deltaY = e.clientY - startRef.current.y
    if (!startRef.current.locked) {
      if (Math.hypot(deltaX, deltaY) < 8) return
      startRef.current.locked = Math.abs(deltaX) > Math.abs(deltaY) ? 'x' : 'y'
      if (startRef.current.locked === 'x') {
        setDragging(true)
        e.currentTarget.setPointerCapture?.(e.pointerId)
      }
    }
    if (startRef.current.locked === 'x') {
      // Gentle rubber resistance beyond threshold
      const clamped = Math.abs(deltaX) > THRESHOLD
        ? Math.sign(deltaX) * (THRESHOLD + (Math.abs(deltaX) - THRESHOLD) * 0.32)
        : deltaX
      setDx(clamped)
    }
  }

  const finishSwipe = () => {
    if (!startRef.current.active) return
    const wasHorizontal = startRef.current.locked === 'x'
    startRef.current.active = false
    startRef.current.locked = null
    setDragging(false)

    if (wasHorizontal && Math.abs(dx) >= 16) {
      suppressedClickRef.current = true
      setTimeout(() => { suppressedClickRef.current = false }, 120)
    }

    if (dx >= THRESHOLD && onSwipeRight) {
      onSwipeRight(cardRef.current)
      spawnParticleBurst(cardRef.current, { count: 10, spread: 48 })
    } else if (dx <= -THRESHOLD && onSwipeLeft) {
      onSwipeLeft(cardRef.current)
      spawnParticleBurst(cardRef.current, { count: 10, spread: 48 })
    }
    setDx(0)
  }

  const armedRight = dx >= THRESHOLD
  const armedLeft = dx <= -THRESHOLD

  return (
    <div
      ref={cardRef}
      className={`ik-swipe-shell ${className}`}
      onClickCapture={(e) => {
        if (suppressedClickRef.current) {
          e.preventDefault()
          e.stopPropagation()
        }
      }}
    >
      <div className={`ik-swipe-tray tray-left ${armedRight ? 'is-armed' : ''}`} aria-hidden="true">
        <i className={rightIcon}></i>
        <span>{rightLabel}</span>
      </div>
      <div className={`ik-swipe-tray tray-right ${armedLeft ? 'is-armed' : ''}`} aria-hidden="true">
        <span>{leftLabel}</span>
        <i className={leftIcon}></i>
      </div>
      <div
        className={`ik-swipe-surface ${dragging ? 'is-dragging' : ''}`}
        style={{ transform: `translate3d(${dx.toFixed(1)}px, 0, 0)` }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={finishSwipe}
        onPointerCancel={finishSwipe}
      >
        {children}
      </div>
    </div>
  )
}

/**
 * 08. Selection-aware floating toolbar + 10. Multi-selection fanned stack preview.
 */
export function SelectionToolbar({
  selectedItems = [],
  onCompare,
  onCopyAll,
  onClear,
  onRemoveOne
}) {
  const open = selectedItems.length > 0
  const stackPreview = selectedItems.slice(0, 4)

  return createPortal(
    <div
      className={`ik-sel-bar ${open ? 'is-open' : ''}`}
      role="region"
      aria-label="Selected systems actions"
      aria-hidden={!open}
    >
      {/* 10. Fanned mini-card stack showing multi-selection */}
      <div className="ik-stack-deck" aria-hidden="true">
        {stackPreview.map((item, idx) => {
          const mid = idx - (stackPreview.length - 1) / 2
          return (
            <button
              key={item.id}
              type="button"
              className="ik-stack-card"
              style={{
                background: item.gradient,
                transform: `translate3d(${(mid * 10).toFixed(1)}px, ${(Math.abs(mid) * 2).toFixed(1)}px, 0) rotate(${(mid * 8).toFixed(1)}deg)`,
                zIndex: idx + 1
              }}
              title={`Remove ${item.shortTitle}`}
              onClick={() => onRemoveOne?.(item.id)}
              tabIndex={open ? 0 : -1}
            >
              <span>{item.shortTitle.slice(0, 2).toUpperCase()}</span>
            </button>
          )
        })}
        <span className="ik-stack-badge">{selectedItems.length}</span>
      </div>

      <div className="ik-sel-meta">
        <strong>{selectedItems.length} selected</strong>
        <span>{selectedItems.length >= 2 ? 'Ready to compare' : 'Pick 1 more to compare'}</span>
      </div>

      <div className="ik-sel-actions">
        <button
          type="button"
          className="ik-sel-btn is-primary"
          disabled={selectedItems.length < 2}
          onClick={onCompare}
        >
          <i className="fa-solid fa-code-compare"></i>
          <span>Compare</span>
        </button>

        <button type="button" className="ik-sel-btn" onClick={onCopyAll}>
          <i className="fa-regular fa-clone"></i>
          <span>Copy URLs</span>
        </button>

        <HoldToConfirmButton
          label="Clear"
          holdingLabel="Hold…"
          doneLabel="Cleared"
          variant="ghost"
          icon="fa-solid fa-xmark"
          duration={750}
          onConfirm={onClear}
          className="ik-sel-clear"
        />
      </div>
    </div>,
    document.body
  )
}

/**
 * 11. Animated empty-state transition with pulsing radar rings and suggestion chips.
 */
export function AnimatedEmptyState({
  query,
  suggestions = ['RAG', 'FastAPI', 'React', 'PostgreSQL', 'WebSockets'],
  onSuggestion,
  onReset
}) {
  return (
    <div className="ik-empty-stage" role="status" aria-live="polite">
      <div className="ik-empty-radar" aria-hidden="true">
        <span className="ik-radar-wave w1" />
        <span className="ik-radar-wave w2" />
        <span className="ik-radar-wave w3" />
        <span className="ik-radar-core">
          <i className="fa-solid fa-magnifying-glass"></i>
        </span>
      </div>
      <h3 className="ik-empty-title">No systems match “{query}”</h3>
      <p className="ik-empty-sub">
        Try a stack keyword below or reset all active filters.
      </p>
      <div className="ik-empty-chips">
        {suggestions.map((tag, i) => (
          <button
            key={tag}
            type="button"
            className="ik-empty-chip"
            style={{ animationDelay: `${80 + i * 45}ms` }}
            onClick={() => onSuggestion?.(tag)}
          >
            {tag}
          </button>
        ))}
      </div>
      <button type="button" className="btn-glass ik-empty-reset" onClick={onReset}>
        <i className="fa-solid fa-rotate-left"></i>
        <span>Reset Filters</span>
      </button>
    </div>
  )
}
