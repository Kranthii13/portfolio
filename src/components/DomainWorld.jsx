import { useState, useEffect, useRef } from 'react'
import './DomainWorld.css'

export function DomainWorld({ realms, onExit }) {
  const [selectedRealm, setSelectedRealm] = useState(realms[0])
  const [activeSpell, setActiveSpell] = useState(0)
  const [isExpanding, setIsExpanding] = useState(true)
  const [activeCastName, setActiveCastName] = useState('DOMAIN EXPANSION: ACTIVE')
  const [soundEnabled, setSoundEnabled] = useState(true)
  const canvasRef = useRef(null)

  // Trigger expansion shockwave on initial entry and realm switch
  const handleSwitchRealm = (realm) => {
    setSelectedRealm(realm)
    setActiveSpell(0)
    setIsExpanding(true)
    setActiveCastName(`DOMAIN EXPANSION: ${realm.title.toUpperCase()}`)

    setTimeout(() => {
      setIsExpanding(false)
    }, 900)
  }

  const handleCastSpell = (spell, index) => {
    setActiveSpell(index)
    setActiveCastName(`CASTING TECHNIQUE: ${spell.name.toUpperCase()}`)
  }

  // Interactive Live Canvas with Domain Shader Particles & Cursor Gravity
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animationFrameId
    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const handleResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }

    window.addEventListener('resize', handleResize)

    // Particle vortex & spatial field
    const particleCount = 140
    const particles = []
    const baseColor = selectedRealm.auraColor

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 1.6,
        vy: (Math.random() - 0.5) * 1.6,
        radius: Math.random() * 3 + 1,
        alpha: Math.random() * 0.7 + 0.3,
        angle: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.02 + 0.005,
        orbitRadius: Math.random() * (Math.min(width, height) * 0.45) + 40
      })
    }

    const mouse = { x: width * 0.5, y: height * 0.5 }
    const shockwaves = []

    const handlePointerMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }

    const handlePointerDown = (e) => {
      shockwaves.push({
        x: e.clientX,
        y: e.clientY,
        radius: 10,
        maxRadius: 280,
        alpha: 0.8
      })
    }

    window.addEventListener('mousemove', handlePointerMove, { passive: true })
    window.addEventListener('mousedown', handlePointerDown)

    const render = () => {
      ctx.clearRect(0, 0, width, height)

      // Draw active shockwaves
      for (let s = shockwaves.length - 1; s >= 0; s--) {
        const sw = shockwaves[s]
        ctx.beginPath()
        ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2)
        ctx.strokeStyle = baseColor
        ctx.globalAlpha = sw.alpha
        ctx.lineWidth = 3
        ctx.stroke()
        ctx.globalAlpha = 1.0
        sw.radius += 5.5
        sw.alpha -= 0.018

        if (sw.alpha <= 0 || sw.radius >= sw.maxRadius) {
          shockwaves.splice(s, 1)
        }
      }

      // Draw Orbiting Domain Particles with vortex gravitational pull
      const centerX = width * 0.5
      const centerY = height * 0.5

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]

        // Orbit around center with slight mouse influence
        p.angle += p.speed
        p.x = centerX + Math.cos(p.angle) * p.orbitRadius + (mouse.x - centerX) * 0.1
        p.y = centerY + Math.sin(p.angle) * p.orbitRadius + (mouse.y - centerY) * 0.1

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = baseColor
        ctx.globalAlpha = p.alpha
        ctx.shadowBlur = 12
        ctx.shadowColor = baseColor
        ctx.fill()
        ctx.shadowBlur = 0
        ctx.globalAlpha = 1.0

        // Interconnect nearby particles with cosmic threads
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j]
          const dx = p.x - p2.x
          const dy = p.y - p2.y
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < 110) {
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = baseColor
            ctx.globalAlpha = (1 - dist / 110) * 0.35
            ctx.lineWidth = 1
            ctx.stroke()
            ctx.globalAlpha = 1.0
          }
        }
      }

      animationFrameId = requestAnimationFrame(render)
    }

    render()

    return () => {
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('mousemove', handlePointerMove)
      window.removeEventListener('mousedown', handlePointerDown)
      cancelAnimationFrame(animationFrameId)
    }
  }, [selectedRealm])

  return (
    <div
      className="domain-world-container"
      style={{
        '--realm-accent': selectedRealm.auraColor,
        '--realm-glow': selectedRealm.bgGlow
      }}
    >
      {/* Live Particle & Vortex Canvas */}
      <canvas ref={canvasRef} className="domain-interactive-canvas" />

      {/* Domain Expansion Tunnel Warp Shader */}
      <div className={`domain-tunnel-overlay ${isExpanding ? 'expanding-shutter' : ''}`} />

      {/* Floating Magical Rune Circles */}
      <div className="domain-magic-rune-1" />
      <div className="domain-magic-rune-2" />

      {/* HUD User Interface */}
      <div className="domain-hud-layer">
        {/* Top HUD */}
        <div className="domain-hud-top">
          <button type="button" className="domain-back-btn" onClick={onExit}>
            <i className="fa-solid fa-arrow-left"></i>
            <span>Return to Portfolio</span>
          </button>

          <div className="domain-status-badge">
            <span className="pulse-core"></span>
            <span>REALM ENGINE ACTIVE &bull; {selectedRealm.universe.toUpperCase()}</span>
          </div>

          <div className="domain-hud-controls">
            <button
              type="button"
              className="sound-toggle-btn"
              onClick={() => setSoundEnabled(!soundEnabled)}
              title={soundEnabled ? 'Mute SFX' : 'Enable SFX'}
            >
              <i className={soundEnabled ? 'fa-solid fa-volume-high' : 'fa-solid fa-volume-xmark'}></i>
            </button>
          </div>
        </div>

        {/* Center Game Stage (Lore + Core Orb + Spell Wheel) */}
        <div className="domain-center-stage">
          {/* Left Lore Card */}
          <div className="realm-lore-hud">
            <div className="realm-origin-tag">
              <i className={selectedRealm.universeIcon}></i> {selectedRealm.universe} &bull; {selectedRealm.form}
            </div>
            <div className="realm-kanji-title">{selectedRealm.japanese}</div>
            <h2 className="realm-main-title">{selectedRealm.title}</h2>
            <div className="realm-wielder">Wielder: <span>{selectedRealm.character}</span></div>
            <p className="realm-flavor-text">{selectedRealm.description}</p>
          </div>

          {/* Center Orb Station */}
          <div className="realm-visual-core">
            <div className="domain-orb-station">
              <div className="orb-ring-outer"></div>
              <div className="orb-ring-inner"></div>
              <button
                type="button"
                className="orb-nucleus"
                onClick={() => handleSwitchRealm(selectedRealm)}
                title="Click to Trigger Domain Expansion Shockwave"
              >
                <i className={selectedRealm.universeIcon}></i>
              </button>
            </div>
            <span className="orb-cast-label">
              <i className="fa-solid fa-crosshairs"></i> Tap Core To Re-Cast Domain
            </span>
          </div>

          {/* Right Spell Wheel */}
          <div className="spell-node-network">
            <div className="spell-network-header">
              <h4><i className="fa-solid fa-wand-magic-sparkles"></i> Innate Techniques</h4>
              <span>Select node</span>
            </div>

            {selectedRealm.abilities.map((ability, idx) => (
              <div
                key={ability.name}
                className={`spell-node-card ${activeSpell === idx ? 'active-spell' : ''}`}
                onClick={() => handleCastSpell(ability, idx)}
              >
                <div className="spell-card-top">
                  <span className="spell-index">NODE 0{idx + 1}</span>
                  <span className="spell-name">{ability.name}</span>
                </div>
                <p className="spell-card-desc">{ability.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Active Cast Notification Toast */}
        {activeCastName && (
          <div className="active-cast-toast">
            <span className="pulse-core"></span>
            <span>{activeCastName}</span>
          </div>
        )}

        {/* Bottom Multiverse Dimension Dock */}
        <div className="domain-bottom-dock">
          <span className="dock-caption">Choose Dimension Realm to Expand</span>
          <div className="dimension-wheel-tabs">
            {realms.map((realm) => (
              <button
                key={realm.id}
                type="button"
                className={`dimension-tab-item ${selectedRealm.id === realm.id ? 'active-dimension' : ''}`}
                style={{
                  '--tab-color': realm.auraColor,
                  '--tab-glow': realm.bgGlow
                }}
                onClick={() => handleSwitchRealm(realm)}
              >
                <i className={realm.universeIcon}></i>
                <span>{realm.character} ({realm.universe})</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
