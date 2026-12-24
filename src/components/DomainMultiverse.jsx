import { useEffect, useRef, useState } from 'react'
import confetti from 'canvas-confetti'
import { GlidingTabs, MagneticButton, TextDecode } from './MotionPrimitives'
import { MULTIVERSE_DATA, UNIVERSE_TABS } from '../data/multiverseData'
import { sfx } from '../game/soundEngine'
import './DomainMultiverse.css'

/**
 * Live HTML5 Canvas Power VFX Renderer supporting:
 * nika (Gear 5), steam (Gear 2), impact (Gear 3), lightning (Gear 4 / Black Flash / Chidori),
 * slash / triple-slash (Zoro / Sukuna), purple (Hollow Purple), domain (Infinite Void / ROOM),
 * spiral (Rasenshuriken), arise (Solo Leveling), fire (Baryon / Ifrit).
 */
function PowerVfxCanvas({ color, fx, triggerCount }) {
  const canvasRef = useRef(null)
  const burstsRef = useRef([])
  const fxRef = useRef({ color, fx })

  useEffect(() => {
    fxRef.current = { color, fx }
  }, [color, fx])

  // Trigger dramatic burst whenever form/ability is cast
  useEffect(() => {
    if (triggerCount === 0) return
    const type = fxRef.current.fx
    const col = fxRef.current.color
    burstsRef.current.push({
      type,
      color: col,
      age: 0,
      maxAge: type === 'nika' || type === 'purple' || type === 'arise' ? 88 : 60,
      seed: Math.random() * 100
    })
  }, [triggerCount])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let width = 0
    let height = 0
    let rafId
    const ambient = Array.from({ length: 42 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0012,
      vy: -0.001 - Math.random() * 0.0025,
      r: 1.4 + Math.random() * 2.4
    }))

    const resize = () => {
      const parent = canvas.parentElement
      width = parent ? parent.clientWidth : 600
      height = parent ? parent.clientHeight : 420
      canvas.width = width
      canvas.height = height
    }
    resize()
    window.addEventListener('resize', resize)

    const drawLightning = (x1, y1, x2, y2, col, segs = 9, amp = 26) => {
      ctx.save()
      ctx.strokeStyle = col
      ctx.lineWidth = 2.6
      ctx.shadowColor = col
      ctx.shadowBlur = 14
      ctx.beginPath()
      ctx.moveTo(x1, y1)
      for (let i = 1; i < segs; i++) {
        const t = i / segs
        ctx.lineTo(
          x1 + (x2 - x1) * t + (Math.random() - 0.5) * amp,
          y1 + (y2 - y1) * t + (Math.random() - 0.5) * amp
        )
      }
      ctx.lineTo(x2, y2)
      ctx.stroke()
      ctx.strokeStyle = '#ffffff'
      ctx.lineWidth = 1
      ctx.stroke()
      ctx.restore()
    }

    const drawSlash = (cx, cy, angle, len, col, prog) => {
      ctx.save()
      ctx.translate(cx, cy)
      ctx.rotate(angle)
      const alpha = 1 - prog
      const grad = ctx.createLinearGradient(-len, 0, len, 0)
      grad.addColorStop(0, 'transparent')
      grad.addColorStop(0.5, col)
      grad.addColorStop(1, 'transparent')
      ctx.globalAlpha = alpha
      ctx.strokeStyle = grad
      ctx.lineWidth = (1 - prog) * 18 + 2
      ctx.shadowColor = col
      ctx.shadowBlur = 24
      ctx.beginPath()
      ctx.moveTo(-len * (0.4 + prog * 0.6), 0)
      ctx.lineTo(len * (0.4 + prog * 0.6), 0)
      ctx.stroke()
      ctx.strokeStyle = '#ffffff'
      ctx.lineWidth = (1 - prog) * 4 + 1
      ctx.stroke()
      ctx.restore()
    }

    const render = (t) => {
      const { color: col, fx: mode } = fxRef.current
      ctx.clearRect(0, 0, width, height)
      const cx = width / 2
      const cy = height / 2

      // Ambient drifting particles tailored to current form
      ambient.forEach((p) => {
        p.x += mode === 'steam' ? p.vx * 3.2 : p.vx
        p.y += mode === 'arise' || mode === 'fire' || mode === 'steam' ? p.vy * 1.6 : p.vy
        if (p.y < -0.04) { p.y = 1.04; p.x = Math.random() }
        if (p.x < -0.04) p.x = 1.04
        if (p.x > 1.04) p.x = -0.04

        ctx.fillStyle = col
        ctx.globalAlpha = mode === 'steam' ? 0.25 : 0.55
        ctx.beginPath()
        ctx.arc(p.x * width, p.y * height, mode === 'steam' ? p.r * 5 : p.r, 0, Math.PI * 2)
        ctx.fill()
      })
      ctx.globalAlpha = 1

      // Continuous idle aura ring by mode
      if (mode === 'nika') {
        const pulse = Math.sin(t * 0.008) * 10
        ctx.save()
        ctx.strokeStyle = '#fef08a'
        ctx.lineWidth = 2.2
        ctx.setLineDash([12, 10])
        ctx.translate(cx, cy)
        ctx.rotate(t * 0.0014)
        ctx.beginPath()
        ctx.arc(0, 0, Math.min(width, height) * 0.34 + pulse, 0, Math.PI * 2)
        ctx.stroke()
        ctx.restore()
      } else if (mode === 'domain') {
        ctx.save()
        ctx.strokeStyle = col
        ctx.globalAlpha = 0.38
        ctx.lineWidth = 1.5
        const r1 = ((t * 0.05) % 180) + 40
        ctx.beginPath()
        ctx.arc(cx, cy, r1, 0, Math.PI * 2)
        ctx.stroke()
        ctx.restore()
      } else if (mode === 'spiral') {
        ctx.save()
        ctx.translate(cx, cy)
        ctx.rotate(t * 0.009)
        ctx.strokeStyle = col
        ctx.lineWidth = 3
        ctx.globalAlpha = 0.48
        for (let b = 0; b < 4; b++) {
          ctx.rotate(Math.PI / 2)
          ctx.beginPath()
          ctx.ellipse(58, 0, 58, 12, 0.2, 0, Math.PI * 2)
          ctx.stroke()
        }
        ctx.restore()
      }

      // Active Cast Bursts
      for (let i = burstsRef.current.length - 1; i >= 0; i--) {
        const b = burstsRef.current[i]
        b.age++
        const prog = b.age / b.maxAge
        const inv = 1 - prog

        if (b.type === 'nika') {
          ctx.save()
          ctx.globalAlpha = inv * 0.85
          ctx.strokeStyle = '#fef08a'
          ctx.lineWidth = 10 * inv + 2
          ctx.beginPath()
          ctx.arc(cx, cy, prog * Math.max(width, height) * 0.55, 0, Math.PI * 2)
          ctx.stroke()
          ctx.strokeStyle = b.color
          ctx.lineWidth = 4 * inv
          ctx.beginPath()
          ctx.arc(cx, cy, prog * Math.max(width, height) * 0.4, 0, Math.PI * 2)
          ctx.stroke()
          if (b.age % 3 === 0) {
            const ang = Math.random() * Math.PI * 2
            drawLightning(cx, cy, cx + Math.cos(ang) * 260, cy + Math.sin(ang) * 220, '#facc15', 7, 30)
          }
          ctx.restore()
        } else if (b.type === 'triple-slash') {
          drawSlash(cx, cy - 30, -0.45, width * 0.52, b.color, prog)
          drawSlash(cx, cy + 10, 0.42, width * 0.52, b.color, prog)
          drawSlash(cx, cy, -0.05, width * 0.58, '#ffffff', prog)
        } else if (b.type === 'slash') {
          drawSlash(cx, cy, -0.48 + (b.seed % 1), width * 0.55, b.color, prog)
        } else if (b.type === 'lightning') {
          if (b.age % 2 === 0) {
            for (let k = 0; k < 3; k++) {
              const a = (k / 3) * Math.PI * 2 + b.seed
              drawLightning(cx, cy, cx + Math.cos(a) * 280, cy + Math.sin(a) * 220, b.color, 8, 36)
            }
          }
        } else if (b.type === 'purple') {
          const gap = Math.max(0, (1 - prog * 1.9) * 160)
          ctx.save()
          ctx.globalAlpha = inv
          if (gap > 8) {
            ctx.fillStyle = '#3b82f6'
            ctx.beginPath(); ctx.arc(cx - gap, cy, 26, 0, Math.PI * 2); ctx.fill()
            ctx.fillStyle = '#ef4444'
            ctx.beginPath(); ctx.arc(cx + gap, cy, 26, 0, Math.PI * 2); ctx.fill()
          } else {
            ctx.fillStyle = '#a855f7'
            ctx.shadowColor = '#a855f7'; ctx.shadowBlur = 40
            ctx.beginPath(); ctx.arc(cx, cy, 30 + prog * 180, 0, Math.PI * 2); ctx.fill()
            ctx.fillStyle = '#ffffff'
            ctx.beginPath(); ctx.arc(cx, cy, 14 + prog * 70, 0, Math.PI * 2); ctx.fill()
          }
          ctx.restore()
        } else if (b.type === 'arise') {
          ctx.save()
          ctx.globalAlpha = inv
          for (let s = 0; s < 14; s++) {
            const x = (width / 14) * s + 18
            const h = (prog * 1.2) * height * (0.4 + Math.sin(s + b.seed) * 0.25)
            const grad = ctx.createLinearGradient(x, height, x, height - h)
            grad.addColorStop(0, b.color)
            grad.addColorStop(1, 'transparent')
            ctx.fillStyle = grad
            ctx.fillRect(x - 10, height - h, 20, h)
          }
          ctx.restore()
        } else {
          // ring, steam, impact, domain, spiral, fire
          ctx.save()
          ctx.globalAlpha = inv
          ctx.strokeStyle = b.color
          ctx.lineWidth = (b.type === 'impact' ? 16 : 6) * inv + 1
          ctx.beginPath()
          ctx.arc(cx, cy, prog * Math.max(width, height) * 0.48, 0, Math.PI * 2)
          ctx.stroke()
          ctx.restore()
        }

        if (b.age >= b.maxAge) burstsRef.current.splice(i, 1)
      }

      rafId = requestAnimationFrame(render)
    }

    rafId = requestAnimationFrame(render)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className="dm-vfx-canvas" aria-hidden="true" />
}

function getContrastInk(hex) {
  if (!hex || typeof hex !== 'string') return '#0a0b0f'
  const clean = hex.replace('#', '')
  if (clean.length !== 6) return '#0a0b0f'
  const r = parseInt(clean.slice(0, 2), 16) / 255
  const g = parseInt(clean.slice(2, 4), 16) / 255
  const b = parseInt(clean.slice(4, 6), 16) / 255
  const lin = (c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4))
  const lum = 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
  return lum > 0.36 ? '#0a0b0f' : '#ffffff'
}

export function DomainMultiverse({ onExitHome, onPlayArena }) {
  const [universeId, setUniverseId] = useState('one-piece')
  const universe = MULTIVERSE_DATA[universeId]
  const [charId, setCharId] = useState(universe.characters[0].id)
  const character =
    universe.characters.find((c) => c.id === charId) || universe.characters[0]
  const [formId, setFormId] = useState(character.defaultForm)
  const form = character.forms.find((f) => f.id === formId) || character.forms[0]

  const [triggerCount, setTriggerCount] = useState(1)
  const [activeFx, setActiveFx] = useState(form.fx)
  const [callout, setCallout] = useState('')
  const [shaking, setShaking] = useState(false)
  const [flash, setFlash] = useState(false)
  const stageRef = useRef(null)

  const activeArt = form.image || character.image

  const handleStageParallax = (e) => {
    const el = stageRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = ((e.clientX - rect.left) / rect.width - 0.5) * 2
    const py = ((e.clientY - rect.top) / rect.height - 0.5) * 2
    el.style.setProperty('--px', `${(-px * 12).toFixed(1)}px`)
    el.style.setProperty('--py', `${(-py * 10).toFixed(1)}px`)
  }

  const resetStageParallax = () => {
    stageRef.current?.style.setProperty('--px', '0px')
    stageRef.current?.style.setProperty('--py', '0px')
  }

  // Reset character/form when switching universes
  const handleUniverseChange = (nextId) => {
    setUniverseId(nextId)
    const first = MULTIVERSE_DATA[nextId].characters[0]
    setCharId(first.id)
    setFormId(first.defaultForm)
    const f = first.forms.find((x) => x.id === first.defaultForm) || first.forms[0]
    setActiveFx(f.fx)
    setTriggerCount((n) => n + 1)
    setCallout('')
  }

  const handleCharChange = (c) => {
    setCharId(c.id)
    setFormId(c.defaultForm)
    const f = c.forms.find((x) => x.id === c.defaultForm) || c.forms[0]
    setActiveFx(f.fx)
    setTriggerCount((n) => n + 1)
    setCallout(`${c.name} — ${f.label}`)
  }

  const fireEffect = (fxType, label, big = false) => {
    setActiveFx(fxType)
    setTriggerCount((n) => n + 1)
    setCallout(label)
    setShaking(true)
    setFlash(true)
    setTimeout(() => setFlash(false), 180)
    setTimeout(() => setShaking(false), 320)
    try {
      if (typeof sfx?.playSkill === 'function') sfx.playSkill()
    } catch {}
    if (big) {
      try {
        confetti({
          particleCount: 75,
          spread: 100,
          origin: { y: 0.55 },
          colors: [form.color, '#ffffff', character.accent]
        })
      } catch {}
    }
  }

  const handleFormSwitch = (f) => {
    setFormId(f.id)
    const isUltimate = f.id === 'gear-5' || f.id === 'monarch' || f.id === 'void' || f.id === 'baryon' || f.id === 'koh'
    fireEffect(f.fx, `${f.label} — ${f.tagline}`, isUltimate)
  }

  const statEntries = Object.entries(form.stats)

  return (
    <div
      className={`dm-root ${shaking ? 'is-shaking' : ''}`}
      style={{ '--dm-accent': form.color }}
    >
      <div className="dm-aura-bg" aria-hidden="true" />

      {/* Consistent 3-Zone Top Bar */}
      <header className="dm-topbar">
        <div className="dm-top-left">
          <button type="button" className="home-back-pill" onClick={onExitHome}>
            <i className="fa-solid fa-arrow-left"></i>
            <span>Back Home</span>
          </button>
        </div>

        <div className="dm-top-center">
          <GlidingTabs
            items={UNIVERSE_TABS}
            value={universeId}
            onChange={handleUniverseChange}
            size="sm"
            ariaLabel="Choose anime universe"
          />
        </div>

        <div className="dm-top-right">
          <MagneticButton className="dm-arena-btn" onClick={onPlayArena}>
            <i className="fa-solid fa-gamepad"></i>
            <span>Play 2D Arena</span>
          </MagneticButton>
        </div>
      </header>

      {/* Main Content */}
      <main className="dm-main">
        {/* Universe Header */}
        <div className="dm-universe-head">
          <span className="dm-jp">{universe.jp}</span>
          <h1 className="dm-universe-title">
            <TextDecode key={universe.id} text={universe.name} speed={26} />
          </h1>
          <p className="dm-universe-sub">{universe.tagline}</p>
        </div>

        {/* 2-Column Character Power Stage */}
        <div className="dm-stage-grid">
          {/* Left: CINEMATIC ANIME ARTWORK + LIVE POWER VFX */}
          <div
            ref={stageRef}
            className={`dm-visual-stage dm-cinema-stage ${flash ? 'is-flash' : ''}`}
            onMouseMove={handleStageParallax}
            onMouseLeave={resetStageParallax}
            onClick={() => fireEffect(activeFx, `${form.label}: ${form.tagline}`, false)}
          >
            {activeArt ? (
              <img
                key={activeArt}
                src={activeArt}
                alt={character.name}
                className="dm-cinema-art"
                style={{ filter: form.filter || 'none' }}
              />
            ) : (
              <div className="dm-char-monogram" aria-hidden="true">
                <span>{character.jp}</span>
                <strong>{character.name.split(' ').slice(-1)[0]}</strong>
              </div>
            )}

            <div className="dm-art-vignette" aria-hidden="true" />
            <div className="dm-impact-flash" aria-hidden="true" />
            <PowerVfxCanvas
              color={form.color}
              fx={activeFx}
              triggerCount={triggerCount}
            />

            <div className="dm-stage-overlay-top">
              <span className="dm-form-badge">
                <span className="pulse-live" style={{ background: form.color, boxShadow: `0 0 10px ${form.color}` }} />
                {character.name} • {form.label}
              </span>
              {callout && (
                <span className="dm-callout-pill" key={triggerCount}>
                  {callout}
                </span>
              )}
            </div>

            <div className="dm-stage-overlay-bottom" onClick={(e) => e.stopPropagation()}>
              <div className="dm-forms-row" role="tablist" aria-label="Forms and gears">
                {character.forms.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    role="tab"
                    aria-selected={f.id === form.id}
                    className={`dm-form-pill ${f.id === form.id ? 'active' : ''}`}
                    style={{
                      '--pill-c': f.color,
                      color: f.id === form.id ? getContrastInk(f.color) : undefined
                    }}
                    onClick={() => handleFormSwitch(f)}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="dm-cast-btn"
                style={{ background: form.color, color: getContrastInk(form.color) }}
                onClick={() => fireEffect(form.fx, `${form.label}: ${form.tagline}`, true)}
              >
                <i className="fa-solid fa-bolt"></i>
                <span>Unleash {form.label}</span>
              </button>
            </div>
          </div>

          {/* Right: Character Dossier, Stats & Clickable Abilities */}
          <div className="dm-dossier">
            <div>
              <span className="dm-dossier-kicker">{character.jp} • {character.epithet}</span>
              <h2 className="dm-char-name">{character.name}</h2>
              <p className="dm-form-tagline" style={{ color: form.color }}>
                Active Form: <strong>{form.label}</strong> — {form.tagline}
              </p>
              <p className="dm-char-desc">{character.description}</p>
            </div>

            {/* Live Stat Meters */}
            <div className="dm-stats-box">
              {statEntries.map(([label, val]) => (
                <div key={label} className="dm-stat-row">
                  <div className="dm-stat-head">
                    <span>{label}</span>
                    <span className="dm-stat-val">{val}</span>
                  </div>
                  <div className="dm-stat-track">
                    <div
                      className="dm-stat-fill"
                      style={{ width: `${val}%`, background: form.color }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Clickable Abilities */}
            <div className="dm-abilities-block">
              <span className="dm-section-lbl">Signature Powers — Click to Trigger Animation</span>
              <div className="dm-abilities-list">
                {character.abilities.map((ab, idx) => (
                  <button
                    key={ab.name}
                    type="button"
                    className="dm-ability-card"
                    onClick={() => fireEffect(ab.type, ab.name, idx === character.abilities.length - 1)}
                  >
                    <div className="dm-ab-top">
                      <span className="dm-ab-idx" style={{ color: form.color }}>0{idx + 1}</span>
                      <strong>{ab.name}</strong>
                      <i className="fa-solid fa-play dm-ab-play"></i>
                    </div>
                    <p>{ab.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Clean 4-Character Roster Strip */}
        <section className="dm-roster-section">
          <span className="dm-section-lbl">{universe.name} Roster</span>
          <div className="dm-roster-grid">
            {universe.characters.map((c) => {
              const isSelected = c.id === character.id
              return (
                <button
                  key={c.id}
                  type="button"
                  className={`dm-roster-card ${c.image ? 'has-thumb' : ''} ${isSelected ? 'active' : ''}`}
                  style={{ '--rc-accent': c.accent }}
                  onClick={() => handleCharChange(c)}
                >
                  {c.image && (
                    <img src={c.image} alt="" className="dm-rc-thumb" aria-hidden="true" />
                  )}
                  <div className="dm-rc-content">
                    <div className="dm-rc-head">
                      <span className="dm-rc-dot" style={{ background: c.accent }} />
                      <span className="dm-rc-forms">{c.forms.length} {c.forms.length === 1 ? 'Form' : 'Forms'}</span>
                    </div>
                    <strong className="dm-rc-name">{c.name}</strong>
                    <span className="dm-rc-ep">{c.epithet}</span>
                  </div>
                </button>
              )
            })}
          </div>
        </section>
      </main>
    </div>
  )
}
