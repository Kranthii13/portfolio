import { useEffect, useRef, useState } from 'react'
import {
  drawFighter,
  drawTrainingDummy,
  drawUniverseStage
} from './AnimeFighterRenderer'

/**
 * PlayableStage — live 60fps interactive anime game arena inside DomainMultiverse!
 * Keyboard: A/D or Arrow keys move, W/Space jump, Shift dash, J attack, K skill.
 * Mouse / Touch: on-screen buttons + click canvas to strike!
 */
export function PlayableStage({
  universeId,
  character,
  form,
  activeFx,
  triggerCount,
  onHitCallback
}) {
  const canvasRef = useRef(null)
  const [combo, setCombo] = useState(0)
  const stateRef = useRef({
    player: { x: 180, y: 0, vx: 0, vy: 0, facing: 1, state: 'idle', animTimer: 0, onGround: true, scale: 1 },
    dummy: { x: 460, wobble: 0, vw: 0, hitFlash: 0 },
    keys: {},
    particles: [],
    slashes: [],
    afterimages: [],
    floats: [],
    shake: 0,
    combo: 0,
    comboTimer: 0,
    groundY: 360,
    w: 640,
    h: 440
  })

  const metaRef = useRef({ universeId, character, form, activeFx })
  useEffect(() => {
    metaRef.current = { universeId, character, form, activeFx }
  }, [activeFx, character, form, universeId])

  const spawnBurst = (type, col, customDmg) => {
    const s = stateRef.current
    const p = s.player
    const d = s.dummy
    p.state = 'skill'
    p.animTimer = 24
    s.shake = 10

    const cx = (p.x + d.x) / 2
    const cy = s.groundY - 62

    // Slash / Energy burst visual
    s.slashes.push({ type, color: col, x: d.x, y: s.groundY - 62, cx, cy, age: 0, maxAge: 34 })

    // Hit training dummy with real knockback + floating damage!
    const dmg = customDmg || Math.floor(85 + Math.random() * 140)
    d.vw = (d.x >= p.x ? 1 : -1) * 0.24
    d.hitFlash = 10
    s.combo += 1
    s.comboTimer = 140
    setCombo(s.combo)
    s.floats.push({ x: d.x + (Math.random() - 0.5) * 30, y: s.groundY - 120, text: `${dmg}`, color: col, age: 0 })

    // Particles
    for (let i = 0; i < 24; i++) {
      const ang = Math.random() * Math.PI * 2
      const spd = 2 + Math.random() * 7
      s.particles.push({
        x: d.x,
        y: s.groundY - 60,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 2,
        r: 2 + Math.random() * 3.5,
        color: i % 3 === 0 ? '#ffffff' : col,
        life: 24 + Math.random() * 20
      })
    }
    onHitCallback?.(s.combo)
  }

  // Fire external cast / gear transformation triggers
  useEffect(() => {
    if (triggerCount === 0) return
    spawnBurst(activeFx, form.color, form.stats?.Power ? form.stats.Power * 12 : 1200)
  }, [triggerCount])

  // Action methods for on-screen buttons
  const doAction = (action) => {
    const s = stateRef.current
    const p = s.player
    if (action === 'jump' && p.onGround) {
      p.vy = -13.2
      p.onGround = false
      p.state = 'jump'
    } else if (action === 'dash') {
      p.vx = p.facing * 15
      p.state = 'dash'
      p.animTimer = 14
      s.afterimages.push({ x: p.x, y: p.y, facing: p.facing, alpha: 0.6 })
    } else if (action === 'attack') {
      p.state = 'attack'
      p.animTimer = 18
      p.facing = s.dummy.x >= p.x ? 1 : -1
      const dist = Math.abs(s.dummy.x - p.x)
      if (dist < 220) {
        spawnBurst(metaRef.current.activeFx, metaRef.current.form.color, Math.floor(140 + Math.random() * 180))
      } else {
        p.vx = p.facing * 9
      }
    } else if (action === 'skill') {
      p.facing = s.dummy.x >= p.x ? 1 : -1
      spawnBurst(metaRef.current.activeFx, metaRef.current.form.color, Math.floor(680 + Math.random() * 480))
    }
  }

  // Hold movement helper for touch/mouse buttons
  const setVirtualKey = (key, down) => {
    stateRef.current.keys[key] = down
  }

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let rafId

    const resize = () => {
      const parent = canvas.parentElement
      const w = parent ? parent.clientWidth : 640
      const h = parent ? parent.clientHeight : 460
      canvas.width = w
      canvas.height = h
      const s = stateRef.current
      s.w = w
      s.h = h
      s.groundY = h - 76
      if (s.player.y === 0 || s.player.y > s.groundY) s.player.y = s.groundY
      s.dummy.x = Math.min(w - 110, Math.max(s.dummy.x, w * 0.66))
    }
    resize()
    window.addEventListener('resize', resize)

    const onKeyDown = (e) => {
      if (e.target?.tagName === 'INPUT' || e.target?.tagName === 'TEXTAREA') return
      const k = e.key.toLowerCase()
      stateRef.current.keys[k] = true
      if (k === ' ' || k === 'w' || k === 'arrowup') {
        if (stateRef.current.player.onGround) {
          stateRef.current.player.vy = -13.2
          stateRef.current.player.onGround = false
          stateRef.current.player.state = 'jump'
        }
      } else if (k === 'shift') {
        doAction('dash')
      } else if (k === 'j') {
        doAction('attack')
      } else if (k === 'k') {
        doAction('skill')
      }
    }
    const onKeyUp = (e) => {
      stateRef.current.keys[e.key.toLowerCase()] = false
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)

    const tick = (t) => {
      const s = stateRef.current
      const p = s.player
      const d = s.dummy
      const { universeId: uId, character: ch, form: fm } = metaRef.current

      // Movement
      const left = s.keys.a || s.keys.arrowleft
      const right = s.keys.d || s.keys.arrowright
      const moveSpeed = ch.id === 'luffy' && fm.id === 'gear-2' ? 7.6 : 5.4

      if (p.state !== 'dash') {
        if (left) {
          p.vx = -moveSpeed
          p.facing = -1
          if (p.onGround && p.animTimer <= 0) p.state = 'run'
        } else if (right) {
          p.vx = moveSpeed
          p.facing = 1
          if (p.onGround && p.animTimer <= 0) p.state = 'run'
        } else {
          p.vx *= 0.78
          if (p.onGround && p.animTimer <= 0) p.state = 'idle'
        }
      }

      p.x += p.vx
      p.x = Math.max(46, Math.min(s.w - 46, p.x))

      // Gravity
      p.vy += 0.65
      p.y += p.vy
      if (p.y >= s.groundY) {
        p.y = s.groundY
        p.vy = 0
        p.onGround = true
      }

      if (p.animTimer > 0) {
        p.animTimer--
        if (p.animTimer === 0 && p.onGround) p.state = 'idle'
      }

      // Afterimages for Gear 2 / Dash
      if (p.state === 'dash' || (ch.id === 'luffy' && fm.id === 'gear-2' && Math.abs(p.vx) > 3)) {
        if (Math.random() < 0.45) {
          s.afterimages.push({ x: p.x, y: p.y, facing: p.facing, alpha: 0.45 })
        }
      }

      // Dummy spring wobble
      d.vw = (d.vw - d.wobble * 0.22) * 0.84
      d.wobble += d.vw
      if (d.hitFlash > 0) d.hitFlash--

      if (s.comboTimer > 0) {
        s.comboTimer--
        if (s.comboTimer === 0) { s.combo = 0; setCombo(0) }
      }

      // Draw frame
      ctx.save()
      if (s.shake > 0.2) {
        ctx.translate((Math.random() - 0.5) * s.shake, (Math.random() - 0.5) * s.shake)
        s.shake *= 0.82
      }

      drawUniverseStage(ctx, s.w, s.h, s.groundY, uId, t, fm.color)

      // Training dummy
      drawTrainingDummy(ctx, d, s.groundY, fm.color)

      // Afterimages
      for (let i = s.afterimages.length - 1; i >= 0; i--) {
        const ai = s.afterimages[i]
        ctx.save()
        ctx.globalAlpha = ai.alpha
        drawFighter(ctx, { ...p, x: ai.x, y: ai.y, facing: ai.facing }, ch.id, fm.id, fm.color, t)
        ctx.restore()
        ai.alpha -= 0.045
        if (ai.alpha <= 0) s.afterimages.splice(i, 1)
      }

      // Main animated fighter
      drawFighter(ctx, p, ch.id, fm.id, fm.color, t)

      // Active slashes / shockwaves / lightning / ARISE flames
      for (let i = s.slashes.length - 1; i >= 0; i--) {
        const sl = s.slashes[i]
        sl.age++
        const pr = sl.age / sl.maxAge
        const inv = 1 - pr
        ctx.save()
        ctx.globalAlpha = inv
        if (sl.type === 'triple-slash' || sl.type === 'slash') {
          ctx.translate(sl.x, sl.y)
          const angles = sl.type === 'triple-slash' ? [-0.5, 0.45, 0.02] : [-0.42]
          angles.forEach((a) => {
            ctx.save()
            ctx.rotate(a)
            ctx.strokeStyle = sl.color
            ctx.lineWidth = inv * 14 + 2
            ctx.shadowColor = sl.color
            ctx.shadowBlur = 20
            ctx.beginPath()
            ctx.moveTo(-110, 0)
            ctx.lineTo(110, 0)
            ctx.stroke()
            ctx.strokeStyle = '#ffffff'
            ctx.lineWidth = inv * 3.5 + 1
            ctx.stroke()
            ctx.restore()
          })
        } else if (sl.type === 'arise') {
          for (let k = 0; k < 10; k++) {
            const fx = (s.w / 10) * k + 24
            const fh = pr * 220
            const grad = ctx.createLinearGradient(fx, s.groundY, fx, s.groundY - fh)
            grad.addColorStop(0, sl.color)
            grad.addColorStop(1, 'transparent')
            ctx.fillStyle = grad
            ctx.fillRect(fx - 12, s.groundY - fh, 24, fh)
          }
        } else {
          ctx.strokeStyle = sl.color
          ctx.lineWidth = (sl.type === 'nika' || sl.type === 'impact' ? 14 : 6) * inv + 1
          ctx.beginPath()
          ctx.arc(sl.x, sl.y, pr * 210 + 18, 0, Math.PI * 2)
          ctx.stroke()
        }
        ctx.restore()
        if (sl.age >= sl.maxAge) s.slashes.splice(i, 1)
      }

      // Particles
      for (let i = s.particles.length - 1; i >= 0; i--) {
        const pt = s.particles[i]
        pt.x += pt.vx; pt.y += pt.vy; pt.vy += 0.16; pt.life--
        ctx.fillStyle = pt.color
        ctx.globalAlpha = Math.max(0, pt.life / 35)
        ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2); ctx.fill()
        if (pt.life <= 0) s.particles.splice(i, 1)
      }
      ctx.globalAlpha = 1

      // Floating damage numbers
      for (let i = s.floats.length - 1; i >= 0; i--) {
        const fl = s.floats[i]
        fl.y -= 1.4
        fl.age++
        ctx.globalAlpha = Math.max(0, 1 - fl.age / 40)
        ctx.font = '800 22px "Space Grotesk", sans-serif'
        ctx.fillStyle = '#ffffff'
        ctx.strokeStyle = fl.color
        ctx.lineWidth = 4
        ctx.strokeText(fl.text, fl.x, fl.y)
        ctx.fillText(fl.text, fl.x, fl.y)
        if (fl.age >= 40) s.floats.splice(i, 1)
      }
      ctx.globalAlpha = 1

      ctx.restore()
      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
    }
  }, [])

  return (
    <div className="playable-stage-wrap">
      <canvas
        ref={canvasRef}
        className="playable-stage-canvas"
        onClick={() => doAction('attack')}
      />

      {combo > 1 && (
        <div className="stage-combo-badge" style={{ color: form.color }}>
          {combo} HIT COMBO!
        </div>
      )}

      {/* Clean On-Screen Game Controls */}
      <div className="stage-controls-bar">
        <div className="scb-group">
          <button
            type="button"
            className="scb-btn"
            onPointerDown={() => setVirtualKey('a', true)}
            onPointerUp={() => setVirtualKey('a', false)}
            onPointerLeave={() => setVirtualKey('a', false)}
            aria-label="Move left"
          >
            ←
          </button>
          <button
            type="button"
            className="scb-btn"
            onPointerDown={() => setVirtualKey('d', true)}
            onPointerUp={() => setVirtualKey('d', false)}
            onPointerLeave={() => setVirtualKey('d', false)}
            aria-label="Move right"
          >
            →
          </button>
          <button type="button" className="scb-btn" onClick={() => doAction('jump')}>
            Jump
          </button>
          <button type="button" className="scb-btn" onClick={() => doAction('dash')}>
            Dash
          </button>
        </div>

        <span className="scb-hint">A/D Move • W Jump • Shift Dash • J Hit • K Power</span>

        <div className="scb-group">
          <button type="button" className="scb-btn scb-atk" onClick={() => doAction('attack')}>
            Hit (J)
          </button>
          <button
            type="button"
            className="scb-btn scb-skill"
            style={{ background: form.color }}
            onClick={() => doAction('skill')}
          >
            Skill (K)
          </button>
        </div>
      </div>
    </div>
  )
}
