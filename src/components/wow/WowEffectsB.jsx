import { useEffect, useRef, useState } from 'react'

/**
 * #4 ParticlePortrait — renders thousands of 3D points forming a glowing KB emblem portrait
 * (samples offscreen canvas typography + silhouette halo) that rotate in 3D and follow cursor.
 */
export function ParticlePortrait() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let width = 0
    let height = 0
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let rafId
    const mouse = { x: 0, y: 0, px: 0, py: 0 }
    let particles = []

    const buildParticles = () => {
      const off = document.createElement('canvas')
      const ow = 360
      const oh = 240
      off.width = ow
      off.height = oh
      const octx = off.getContext('2d')
      octx.clearRect(0, 0, ow, oh)

      // Stylized futuristic bust ring + KB monogram
      octx.strokeStyle = '#fff'
      octx.lineWidth = 4
      octx.beginPath()
      octx.arc(ow / 2, oh / 2, 92, 0, Math.PI * 2)
      octx.stroke()

      octx.fillStyle = '#fff'
      octx.font = '800 108px "Space Grotesk", sans-serif'
      octx.textAlign = 'center'
      octx.textBaseline = 'middle'
      octx.fillText('KB', ow / 2, oh / 2 + 4)

      const img = octx.getImageData(0, 0, ow, oh).data
      particles = []
      const step = 4
      for (let y = 0; y < oh; y += step) {
        for (let x = 0; x < ow; x += step) {
          const alpha = img[(y * ow + x) * 4 + 3]
          if (alpha > 120) {
            particles.push({
              bx: (x - ow / 2) * 1.45,
              by: (y - oh / 2) * 1.45,
              bz: (Math.random() - 0.5) * 48,
              x: 0,
              y: 0,
              z: 0,
              hue: 205 + (x / ow) * 75,
              r: 1.3 + Math.random() * 1.2
            })
          }
        }
      }
      // Ambient depth dust
      for (let i = 0; i < 160; i++) {
        particles.push({
          bx: (Math.random() - 0.5) * 580,
          by: (Math.random() - 0.5) * 320,
          bz: (Math.random() - 0.5) * 260,
          x: 0,
          y: 0,
          z: 0,
          hue: 195 + Math.random() * 90,
          r: 0.9 + Math.random() * 1.1
        })
      }
    }

    const resize = () => {
      const parent = canvas.parentElement
      width = parent ? parent.clientWidth : window.innerWidth
      height = parent ? parent.clientHeight : 420
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    buildParticles()
    resize()
    window.addEventListener('resize', resize)

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2
      mouse.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2
    }
    canvas.addEventListener('pointermove', onMove)

    const render = (t) => {
      ctx.clearRect(0, 0, width, height)
      mouse.px += (mouse.x - mouse.px) * 0.08
      mouse.py += (mouse.y - mouse.py) * 0.08

      const rotY = mouse.px * 0.55 + Math.sin(t * 0.0005) * 0.16
      const rotX = -mouse.py * 0.4 + Math.cos(t * 0.0004) * 0.08
      const cosY = Math.cos(rotY)
      const sinY = Math.sin(rotY)
      const cosX = Math.cos(rotX)
      const sinX = Math.sin(rotX)
      const fov = 520

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        // 3D rotation
        const x1 = p.bx * cosY - p.bz * sinY
        const z1 = p.bx * sinY + p.bz * cosY
        const y2 = p.by * cosX - z1 * sinX
        const z2 = p.by * sinX + z1 * cosX + 260
        const scale = fov / Math.max(z2, 60)
        const sx = width / 2 + x1 * scale
        const sy = height / 2 + y2 * scale
        const alpha = Math.max(0.18, Math.min(0.95, scale * 0.62))

        ctx.fillStyle = `hsla(${p.hue}, 92%, 68%, ${alpha})`
        ctx.beginPath()
        ctx.arc(sx, sy, Math.max(0.8, p.r * scale * 0.72), 0, Math.PI * 2)
        ctx.fill()
      }

      rafId = requestAnimationFrame(render)
    }

    rafId = requestAnimationFrame(render)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('pointermove', onMove)
    }
  }, [])

  return (
    <div className="wow-panel particle-portrait-panel">
      <div className="wow-panel-head">
        <span className="wow-tag">04 / PARTICLE PORTRAIT</span>
        <h3 className="wow-panel-title">2,000+ 3D points reacting to your cursor</h3>
        <p className="wow-panel-sub">Sweep across the canvas to tilt &amp; orbit the volumetric identity matrix.</p>
      </div>
      <div className="particle-canvas-wrap">
        <canvas ref={canvasRef} />
      </div>
    </div>
  )
}

/**
 * #1 ExplodedView — scroll-scrubbed 3D layered architecture stack
 * that breaks apart into labelled glass planes, then snaps back together.
 */
const STACK_LAYERS = [
  { name: 'UI & Motion Layer', tech: 'React 18 • Canvas • Physics', color: '#38bdf8' },
  { name: 'API Gateway', tech: 'Node.js • JWT • Rate Limiter', color: '#818cf8' },
  { name: 'AI & RAG Engine', tech: 'FastAPI • LangChain • Embeddings', color: '#a855f7' },
  { name: 'Query Federation', tech: 'Trino MPP • Sub-second SQL', color: '#06b6d4' },
  { name: 'Lakehouse Storage', tech: 'Apache Iceberg • ACID Snapshots', color: '#10b981' }
]

export function ExplodedStack() {
  const wrapRef = useRef(null)
  const [spread, setSpread] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const el = wrapRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const total = Math.max(rect.height - window.innerHeight, 1)
      const p = Math.max(0, Math.min(1, -rect.top / total))
      // Explode out in the middle, snap back neatly at start & end!
      const bell = Math.sin(p * Math.PI)
      setSpread(bell)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section ref={wrapRef} className="exploded-scroll-zone">
      <div className="exploded-sticky">
        <div className="exploded-copy">
          <span className="wow-tag">01 / EXPLODED VIEW</span>
          <h2 className="wow-section-title">Scroll to disassemble the stack.</h2>
          <p className="wow-panel-sub">
            Every production system breaks cleanly into observable, fault-tolerant layers — then snaps back together.
          </p>
          <span className="mono-dim">EXPLOSION FACTOR: {Math.round(spread * 100)}%</span>
        </div>

        <div className="exploded-stage">
          {STACK_LAYERS.map((layer, idx) => {
            const offsetIdx = idx - (STACK_LAYERS.length - 1) / 2
            const tz = offsetIdx * (-92 * spread)
            const ty = offsetIdx * (62 * spread)
            return (
              <div
                key={layer.name}
                className="exploded-layer"
                style={{
                  '--layer-color': layer.color,
                  transform: `perspective(1200px) rotateX(56deg) rotateZ(-28deg) translate3d(0, ${ty.toFixed(1)}px, ${tz.toFixed(1)}px)`
                }}
              >
                <div className="el-face">
                  <span className="el-index">0{idx + 1}</span>
                  <span className="el-name">{layer.name}</span>
                  <span className="el-tech">{layer.tech}</span>
                </div>
                <div className="el-callout" style={{ opacity: Math.min(1, spread * 2.2) }}>
                  <span className="el-line" />
                  <span>{layer.name}</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/**
 * #3 LiquidDistortion — SVG turbulence displacement driven by scroll velocity;
 * ripples and melts gently while scrolling fast, then snaps razor-sharp.
 */
export function LiquidBand({ children }) {
  const turbRef = useRef(null)
  const dispRef = useRef(null)
  const lastScrollRef = useRef(window.scrollY)
  const amtRef = useRef(0)

  useEffect(() => {
    let rafId
    const tick = () => {
      const y = window.scrollY
      const vel = Math.abs(y - lastScrollRef.current)
      lastScrollRef.current = y
      const target = Math.min(26, vel * 0.75)
      amtRef.current += (target - amtRef.current) * 0.16
      if (amtRef.current < 0.25) amtRef.current = 0

      if (dispRef.current) dispRef.current.setAttribute('scale', amtRef.current.toFixed(2))
      if (turbRef.current && amtRef.current > 0.4) {
        const f = 0.012 + (amtRef.current / 26) * 0.018
        turbRef.current.setAttribute('baseFrequency', `${f.toFixed(4)} ${(f * 1.6).toFixed(4)}`)
      }
      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [])

  return (
    <div className="liquid-band-wrap">
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <defs>
          <filter id="liquidScrollFilter">
            <feTurbulence ref={turbRef} type="fractalNoise" baseFrequency="0.015 0.025" numOctaves="2" result="noise" />
            <feDisplacementMap ref={dispRef} in="SourceGraphic" in2="noise" scale="0" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>
      <div className="liquid-band-inner" style={{ filter: 'url(#liquidScrollFilter)' }}>
        {children}
      </div>
    </div>
  )
}

/**
 * #5 DitherExplosion — halftone dots burst outward into streaks of light on scroll.
 */
export function DitherExplosion() {
  const wrapRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const wrap = wrapRef.current
    if (!canvas || !wrap) return
    const ctx = canvas.getContext('2d')
    let width = 0
    let height = 0
    let dots = []

    const init = () => {
      width = wrap.clientWidth
      height = 320
      canvas.width = width
      canvas.height = height
      dots = []
      const cols = Math.floor(width / 18)
      const rows = Math.floor(height / 18)
      const cx = width / 2
      const cy = height / 2
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * 18 + 9
          const y = r * 18 + 9
          const dx = x - cx
          const dy = y - cy
          const d = Math.hypot(dx, dy) || 1
          const ring = Math.max(0.15, 1 - d / (Math.min(width, height) * 0.62))
          if (ring > 0.16) {
            dots.push({
              x,
              y,
              nx: dx / d,
              ny: dy / d,
              speed: 160 + ring * 260 + Math.random() * 120,
              baseR: 1.5 + ring * 3.4,
              hue: 195 + (c / cols) * 110
            })
          }
        }
      }
    }

    const draw = () => {
      const rect = wrap.getBoundingClientRect()
      const prog = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)))
      // Burst around middle of scroll pass
      const explode = Math.max(0, Math.sin(prog * Math.PI))
      const burst = Math.pow(explode, 1.8)

      ctx.clearRect(0, 0, width, height)
      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i]
        const px = dot.x + dot.nx * dot.speed * burst * 0.5
        const py = dot.y + dot.ny * dot.speed * burst * 0.5
        const tailX = px - dot.nx * burst * 34
        const tailY = py - dot.ny * burst * 34

        if (burst > 0.08) {
          ctx.strokeStyle = `hsla(${dot.hue}, 95%, 68%, ${0.25 + burst * 0.55})`
          ctx.lineWidth = dot.baseR * 0.65
          ctx.beginPath()
          ctx.moveTo(tailX, tailY)
          ctx.lineTo(px, py)
          ctx.stroke()
        }

        ctx.fillStyle = `hsla(${dot.hue}, 95%, 74%, ${0.65 + burst * 0.3})`
        ctx.beginPath()
        ctx.arc(px, py, dot.baseR, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const handleResize = () => { init(); draw() }
    init()
    draw()
    window.addEventListener('resize', handleResize)
    window.addEventListener('scroll', draw, { passive: true })
    return () => {
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('scroll', draw)
    }
  }, [])

  return (
    <div ref={wrapRef} className="wow-panel dither-panel">
      <div className="wow-panel-head">
        <span className="wow-tag">05 / DITHER EXPLOSION</span>
        <h3 className="wow-panel-title">Halftone dot matrix bursting into light streaks</h3>
      </div>
      <canvas ref={canvasRef} className="dither-canvas" />
    </div>
  )
}

/**
 * #9 InfiniteZoomTunnel — scroll into the page; each destination lives nested inside the previous one.
 */
export function InfiniteZoomTunnel({ destinations, onSelect }) {
  const zoneRef = useRef(null)
  const [depth, setDepth] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const el = zoneRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const total = Math.max(rect.height - window.innerHeight, 1)
      const p = Math.max(0, Math.min(1, -rect.top / total))
      setDepth(p * (destinations.length - 1))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [destinations.length])

  return (
    <section ref={zoneRef} className="zoom-scroll-zone">
      <div className="zoom-sticky">
        <div className="zoom-top-label">
          <span className="wow-tag">09 / INFINITE ZOOM</span>
          <span>Scroll into each destination — click any portal to warp.</span>
        </div>

        <div className="zoom-tunnel">
          {destinations.map((dest, idx) => {
            const rel = idx - depth
            const scale = Math.pow(0.46, rel)
            const opacity = rel < -0.65 ? 0 : rel > 2.4 ? 0 : Math.min(1, 1 - Math.abs(rel) * 0.42)
            const pointer = Math.abs(rel) < 0.7 ? 'auto' : 'none'
            return (
              <button
                key={dest.id}
                type="button"
                className="zoom-frame"
                style={{
                  '--zf-accent': dest.accent,
                  transform: `translate(-50%, -50%) scale(${Math.min(2.6, Math.max(0.15, scale)).toFixed(3)})`,
                  opacity: opacity.toFixed(3),
                  zIndex: Math.round(50 - rel * 10),
                  pointerEvents: pointer
                }}
                onClick={() => onSelect(dest)}
              >
                <span className="zf-key">[{dest.key}] {dest.kicker}</span>
                <span className="zf-title">{dest.title}</span>
                <span className="zf-sub">{dest.subtitle}</span>
                <span className="zf-cta" style={{ background: dest.gradient }}>
                  {dest.cta} {dest.externalUrl ? '↗' : '→'}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
