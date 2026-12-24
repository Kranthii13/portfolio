import { useEffect, useRef, useState } from 'react'

/**
 * #6 MagneticType — each individual letter pushes away from cursor
 * inside a magnetic radius and springs smoothly back home.
 */
export function MagneticType({ text, className = '', radius = 120, strength = 28 }) {
  const containerRef = useRef(null)
  const letterRefs = useRef([])
  const statesRef = useRef([])
  const mouseRef = useRef({ x: -9999, y: -9999 })
  const rafRef = useRef(null)

  useEffect(() => {
    const letters = text.split('')
    statesRef.current = letters.map(() => ({ x: 0, y: 0, vx: 0, vy: 0, r: 0 }))

    const tick = () => {
      const mx = mouseRef.current.x
      const my = mouseRef.current.y
      letterRefs.current.forEach((el, i) => {
        if (!el || !statesRef.current[i]) return
        const rect = el.getBoundingClientRect()
        const cx = rect.left + rect.width / 2 - statesRef.current[i].x
        const cy = rect.top + rect.height / 2 - statesRef.current[i].y
        const dx = cx - mx
        const dy = cy - my
        const dist = Math.hypot(dx, dy)

        let tx = 0
        let ty = 0
        let tr = 0
        if (dist < radius && dist > 0.1) {
          const force = (1 - dist / radius) * strength
          tx = (dx / dist) * force
          ty = (dy / dist) * force
          tr = (dx / dist) * force * 0.45
        }

        const s = statesRef.current[i]
        // Spring physics
        s.vx = (s.vx + (tx - s.x) * 0.18) * 0.72
        s.vy = (s.vy + (ty - s.y) * 0.18) * 0.72
        s.x += s.vx
        s.y += s.vy
        s.r += (tr - s.r) * 0.2

        el.style.transform = `translate3d(${s.x.toFixed(2)}px, ${s.y.toFixed(2)}px, 0) rotate(${s.r.toFixed(1)}deg)`
      })
      rafRef.current = requestAnimationFrame(tick)
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [radius, strength, text])

  const handleMove = (e) => {
    mouseRef.current = { x: e.clientX, y: e.clientY }
  }
  const handleLeave = () => {
    mouseRef.current = { x: -9999, y: -9999 }
  }

  return (
    <span
      ref={containerRef}
      className={`magnetic-type ${className}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      {text.split('').map((ch, idx) => (
        <span
          key={idx}
          ref={(el) => { letterRefs.current[idx] = el }}
          className="mag-char"
        >
          {ch === ' ' ? '\u00A0' : ch}
        </span>
      ))}
    </span>
  )
}

/**
 * #10 SplitFlapText — airport departure board mechanical flip cycling through words.
 */
const FLAP_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 '

export function SplitFlapText({
  words = ['PORTFOLIO', 'LIFEFLOW', 'DOMAIN WORLD', 'AI SYSTEMS', 'FINANCE PRO'],
  length = 12,
  intervalMs = 2600,
  className = ''
}) {
  const [wordIdx, setWordIdx] = useState(0)
  const [chars, setChars] = useState(() => words[0].padEnd(length, ' ').slice(0, length).split(''))
  const [flipping, setFlipping] = useState(() => new Array(length).fill(false))

  useEffect(() => {
    const id = setInterval(() => {
      setWordIdx((prev) => (prev + 1) % words.length)
    }, intervalMs)
    return () => clearInterval(id)
  }, [intervalMs, words.length])

  useEffect(() => {
    const target = words[wordIdx].toUpperCase().padEnd(length, ' ').slice(0, length)
    const timers = []

    target.split('').forEach((goalChar, i) => {
      let step = 0
      const maxSteps = 4 + (i % 5)
      const t = setTimeout(() => {
        const iv = setInterval(() => {
          step++
          setFlipping((prev) => {
            const next = [...prev]
            next[i] = true
            return next
          })
          setChars((prev) => {
            const next = [...prev]
            next[i] =
              step >= maxSteps
                ? goalChar
                : FLAP_CHARS[Math.floor(Math.random() * (FLAP_CHARS.length - 1))]
            return next
          })
          if (step >= maxSteps) {
            clearInterval(iv)
            setTimeout(() => {
              setFlipping((prev) => {
                const next = [...prev]
                next[i] = false
                return next
              })
            }, 90)
          }
        }, 55)
        timers.push(iv)
      }, i * 38)
      timers.push(t)
    })

    return () => {
      timers.forEach((t) => {
        clearTimeout(t)
        clearInterval(t)
      })
    }
  }, [length, wordIdx, words])

  return (
    <div className={`split-flap-board ${className}`} aria-label={words[wordIdx]}>
      {chars.map((ch, idx) => (
        <span key={idx} className={`flap-cell ${flipping[idx] ? 'is-flip' : ''}`}>
          <span className="flap-char">{ch === ' ' ? '\u00A0' : ch}</span>
          <span className="flap-seam" aria-hidden="true" />
        </span>
      ))}
    </div>
  )
}

/**
 * #2 Before / After Hero + #7 Spotlight Reveal
 * Drag the center divider to wipe between two radically different heroes;
 * moving the cursor also shines a flashlight revealing a secret blueprint layer!
 */
export function BeforeAfterHero({ onQuickEnter }) {
  const [split, setSplit] = useState(52)
  const [dragging, setDragging] = useState(false)
  const stageRef = useRef(null)

  const updateFromClient = (clientX, clientY) => {
    const el = stageRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const mx = clientX - rect.left
    const my = clientY - rect.top
    el.style.setProperty('--flash-x', `${mx}px`)
    el.style.setProperty('--flash-y', `${my}px`)
    el.style.setProperty('--flash-on', '1')
    if (dragging) {
      const pct = Math.max(8, Math.min(92, (mx / rect.width) * 100))
      setSplit(pct)
    }
  }

  return (
    <div
      ref={stageRef}
      className="ba-hero-stage"
      onPointerMove={(e) => updateFromClient(e.clientX, e.clientY)}
      onPointerLeave={() => {
        setDragging(false)
        stageRef.current?.style.setProperty('--flash-on', '0')
      }}
      onPointerUp={() => setDragging(false)}
    >
      {/* BEFORE LAYER — Deep Midnight Architect Hero */}
      <div className="ba-layer ba-before">
        <div className="ba-inner">
          <span className="wow-tag">MODE A / ARCHITECT • MAGNETIC TYPE</span>
          <h1 className="ba-big-title">
            <MagneticType text="KRANTHI" />
            <br />
            <MagneticType text="BACHALI" />
          </h1>
          <p className="ba-sub">
            Push the letters apart. Move your cursor to shine the blueprint flashlight — or drag the divider ↔
          </p>
        </div>
      </div>

      {/* AFTER LAYER — Luminous Electric Departure Board Hero */}
      <div
        className="ba-layer ba-after"
        style={{ clipPath: `inset(0 0 0 ${split}%)` }}
      >
        <div className="ba-after-mesh" aria-hidden="true" />
        <div className="ba-inner">
          <span className="wow-tag wow-tag-light">MODE B / LAUNCHPAD • SPLIT-FLAP</span>
          <div className="ba-flap-wrap">
            <span className="ba-next-lbl">NEXT DEPARTURE →</span>
            <SplitFlapText
              words={['PORTFOLIO', 'LIFEFLOW', 'DOMAIN', 'AI LAB', 'SYSTEMS']}
              length={9}
              intervalMs={2400}
            />
          </div>
          <p className="ba-sub ba-sub-light">
            One engineer. Multiple universes. Pick a destination below or scroll to trigger all 10 live interactions.
          </p>
        </div>
      </div>

      {/* #7 SPOTLIGHT REVEAL — Secret Hidden Blueprint Layer under flashlight */}
      <div className="spotlight-secret-layer" aria-hidden="true">
        <div className="secret-blueprint-grid" />
        <div className="secret-notes">
          <span>[HIDDEN_LAYER // 0xKB]</span>
          <span>RAG • TRINO • ICEBERG • REACT • THREE.JS</span>
          <span>STATUS: READY TO SHIP • 99.9% UPTIME</span>
          <span>EASTER EGG: YOU FOUND THE BLUEPRINT</span>
        </div>
      </div>

      {/* Draggable Split Divider Handle */}
      <div
        className={`ba-divider ${dragging ? 'is-dragging' : ''}`}
        style={{ left: `${split}%` }}
        onPointerDown={(e) => {
          e.stopPropagation()
          e.currentTarget.setPointerCapture?.(e.pointerId)
          setDragging(true)
        }}
        role="slider"
        aria-label="Drag to compare Architect and Launchpad hero modes"
        aria-valuemin={8}
        aria-valuemax={92}
        aria-valuenow={Math.round(split)}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') setSplit((s) => Math.max(8, s - 4))
          if (e.key === 'ArrowRight') setSplit((s) => Math.min(92, s + 4))
        }}
      >
        <span className="ba-handle">
          <i className="fa-solid fa-arrows-left-right"></i>
        </span>
      </div>

      <button
        type="button"
        className="ba-quick-enter-btn"
        onClick={() => onQuickEnter?.('portfolio')}
      >
        <span>Enter Portfolio</span>
        <i className="fa-solid fa-arrow-right"></i>
      </button>
    </div>
  )
}

/**
 * #8 GravityHeadline — letters fall with real gravity, bounce, and can be grabbed & flicked!
 */
const GRAV_WORD = 'BUILD.'

export function GravityHeadline() {
  const arenaRef = useRef(null)
  const itemRefs = useRef([])
  const bodiesRef = useRef([])
  const dragIdxRef = useRef(-1)
  const dragOffRef = useRef({ x: 0, y: 0, lastX: 0, lastY: 0 })
  const rafRef = useRef(null)

  const resetBodies = () => {
    const arena = arenaRef.current
    const w = arena ? arena.clientWidth : 900
    const count = GRAV_WORD.length
    const gap = Math.min(118, (w - 80) / count)
    const startX = (w - gap * (count - 1)) / 2

    bodiesRef.current = GRAV_WORD.split('').map((ch, i) => ({
      ch,
      x: startX + i * gap,
      y: -60 - i * 48,
      vx: (Math.random() - 0.5) * 4.5,
      vy: 0,
      rot: (Math.random() - 0.5) * 28,
      vrot: (Math.random() - 0.5) * 4,
      size: 68
    }))
  }

  useEffect(() => {
    resetBodies()
    const gravity = 0.58
    const bounce = 0.62

    const tick = () => {
      const arena = arenaRef.current
      if (arena) {
        const w = arena.clientWidth
        const h = arena.clientHeight
        const floor = h - 46

        bodiesRef.current.forEach((b, i) => {
          if (i !== dragIdxRef.current) {
            b.vy += gravity
            b.x += b.vx
            b.y += b.vy
            b.rot += b.vrot

            if (b.y > floor) {
              b.y = floor
              b.vy = -b.vy * bounce
              b.vx *= 0.92
              b.vrot *= 0.85
              if (Math.abs(b.vy) < 1.1) b.vy = 0
            }
            if (b.x < 40) {
              b.x = 40
              b.vx = Math.abs(b.vx) * bounce
            } else if (b.x > w - 40) {
              b.x = w - 40
              b.vx = -Math.abs(b.vx) * bounce
            }
          }

          const el = itemRefs.current[i]
          if (el) {
            el.style.transform = `translate3d(${(b.x - 34).toFixed(1)}px, ${(b.y - 38).toFixed(1)}px, 0) rotate(${b.rot.toFixed(1)}deg)`
          }
        })
      }
      rafRef.current = requestAnimationFrame(tick)
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [])

  const onPointerMove = (e) => {
    const idx = dragIdxRef.current
    if (idx === -1 || !arenaRef.current) return
    const rect = arenaRef.current.getBoundingClientRect()
    const mx = e.clientX - rect.left
    const my = e.clientY - rect.top
    const b = bodiesRef.current[idx]
    b.vx = (mx - dragOffRef.current.lastX) * 0.95
    b.vy = (my - dragOffRef.current.lastY) * 0.95
    b.vrot = b.vx * 0.3
    b.x = mx - dragOffRef.current.x
    b.y = my - dragOffRef.current.y
    dragOffRef.current.lastX = mx
    dragOffRef.current.lastY = my
  }

  return (
    <div
      ref={arenaRef}
      className="gravity-arena"
      onPointerMove={onPointerMove}
      onPointerUp={() => { dragIdxRef.current = -1 }}
      onPointerLeave={() => { dragIdxRef.current = -1 }}
    >
      <div className="gravity-meta">
        <span className="wow-tag">08 / GRAVITY HEADLINE</span>
        <p>Grab, drag, and flick the letters across the room.</p>
        <button type="button" className="mini-pill-btn" onClick={resetBodies}>
          <i className="fa-solid fa-rotate-right"></i> Drop Again
        </button>
      </div>

      {GRAV_WORD.split('').map((ch, i) => (
        <div
          key={i}
          ref={(el) => { itemRefs.current[i] = el }}
          className="gravity-letter"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture?.(e.pointerId)
            const rect = arenaRef.current.getBoundingClientRect()
            const mx = e.clientX - rect.left
            const my = e.clientY - rect.top
            const b = bodiesRef.current[i]
            dragIdxRef.current = i
            dragOffRef.current = { x: mx - b.x, y: my - b.y, lastX: mx, lastY: my }
          }}
        >
          {ch}
        </div>
      ))}
    </div>
  )
}
