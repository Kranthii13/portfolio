import { useState, useEffect, useRef } from 'react'
import { animeCharacters } from '../data/animeExactData'
import { sfx } from '../game/soundEngine'
import confetti from 'canvas-confetti'
import './CinematicAnimeDomain.css'

export function CinematicAnimeDomain({ onExit }) {
  const [selectedChar, setSelectedChar] = useState(animeCharacters[0])
  const [activeTab, setActiveTab] = useState(0)
  const [isExpanding, setIsExpanding] = useState(false)
  const [castSkillName, setCastSkillName] = useState(null)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const canvasRef = useRef(null)

  // Trigger Expansion Burst when switching character
  const handleSelectCharacter = (char) => {
    setSelectedChar(char)
    setActiveTab(0)
    setIsExpanding(true)
    sfx.playDomainExpansion()

    setTimeout(() => {
      setIsExpanding(false)
    }, 1200)
  }

  // Cast Signature Technique
  const handleCastAbility = (ability, index) => {
    setActiveTab(index)
    setCastSkillName(ability.name)
    sfx.playSlash()

    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.7 },
      colors: [selectedChar.auraColor, '#ffffff', '#000000']
    })

    setTimeout(() => {
      setCastSkillName(null)
    }, 2400)
  }

  // Cast Full Domain Expansion
  const handleTriggerDomainExpansion = () => {
    setIsExpanding(true)
    setCastSkillName(selectedChar.domainName)
    sfx.playDomainExpansion()

    confetti({
      particleCount: 120,
      spread: 120,
      origin: { y: 0.5 },
      colors: [selectedChar.auraColor, '#ffffff', '#ffd700']
    })

    setTimeout(() => {
      setIsExpanding(false)
    }, 1600)
  }

  // Ambient Domain FX Particle Canvas
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animationId
    let w = (canvas.width = window.innerWidth)
    let h = (canvas.height = window.innerHeight)

    const handleResize = () => {
      w = canvas.width = window.innerWidth
      h = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', handleResize)

    const particles = []
    const count = 75
    const color = selectedChar.auraColor

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5 - 0.5,
        radius: Math.random() * 2.5 + 1,
        alpha: Math.random() * 0.8 + 0.2
      })
    }

    const render = () => {
      ctx.clearRect(0, 0, w, h)

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy

        if (p.x < 0) p.x = w
        if (p.x > w) p.x = 0
        if (p.y < 0) p.y = h
        if (p.y > h) p.y = 0

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = color
        ctx.globalAlpha = p.alpha
        ctx.shadowBlur = 10
        ctx.shadowColor = color
        ctx.fill()
        ctx.shadowBlur = 0
        ctx.globalAlpha = 1.0
      }

      animationId = requestAnimationFrame(render)
    }

    render()

    return () => {
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(animationId)
    }
  }, [selectedChar])

  return (
    <div
      className="anime-cinematic-world"
      style={{
        '--char-color': selectedChar.auraColor,
        '--char-glow': selectedChar.glowColor
      }}
    >
      {/* Background Anime Artwork with Dynamic Parallax & Vignette */}
      <div className="anime-bg-hero-container">
        <img
          src={selectedChar.image}
          alt={selectedChar.name}
          className={`anime-bg-hero-image ${isExpanding ? 'expanding-warp' : ''}`}
        />
        <div className="anime-bg-vignette"></div>
        <div className="anime-cel-shading-grid"></div>
      </div>

      {/* Dynamic Aura Particle Canvas */}
      <canvas ref={canvasRef} className="domain-fx-canvas" />

      {/* Dimensional Expansion Shockwave Effect */}
      {isExpanding && <div className="expansion-screen-flash"></div>}

      {/* UI Overlay */}
      <div className="anime-cinema-hud">
        {/* Top Bar */}
        <div className="cinema-hud-top">
          <button type="button" className="cinema-back-btn" onClick={onExit}>
            <i className="fa-solid fa-arrow-left"></i>
            <span>Return to Portfolio</span>
          </button>

          <div className="cinema-domain-badge">
            <span className="domain-core-pulse"></span>
            <span>{selectedChar.domainJapanese} &bull; {selectedChar.anime.toUpperCase()}</span>
          </div>

          <button
            type="button"
            className="cinema-sound-btn"
            onClick={() => {
              setSoundEnabled(!soundEnabled)
              sfx.enabled = !soundEnabled
            }}
            title={soundEnabled ? 'Mute SFX' : 'Enable SFX'}
          >
            <i className={soundEnabled ? 'fa-solid fa-volume-high' : 'fa-solid fa-volume-xmark'}></i>
          </button>
        </div>

        {/* Center Stage Anime Lore & Interactive Ability Cast */}
        <div className="cinema-main-stage">
          {/* Character Lore & Domain Info */}
          <div className="cinema-char-profile">
            <div className="anime-origin-tag">
              <i className="fa-solid fa-fire-flame-curved"></i>
              <span>{selectedChar.anime} &bull; {selectedChar.japaneseName}</span>
            </div>

            <h1 className="cinema-char-name">{selectedChar.name}</h1>
            <h3 className="cinema-domain-title">{selectedChar.domainName}</h3>

            <p className="cinema-char-quote">"{selectedChar.quote}"</p>

            {/* Quick Stat Meters */}
            <div className="cinema-stats-bar">
              {Object.entries(selectedChar.stats).map(([stat, val]) => (
                <div key={stat} className="stat-meter-box">
                  <div className="stat-meter-label">
                    <span>{stat}</span>
                    <strong>{val}</strong>
                  </div>
                  <div className="meter-track">
                    <div
                      className="meter-fill"
                      style={{ width: `${val}%`, backgroundColor: selectedChar.auraColor }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            {/* Ultimate Domain Cast Action */}
            <button
              type="button"
              className="expand-domain-cta-btn"
              onClick={handleTriggerDomainExpansion}
            >
              <i className="fa-solid fa-infinity"></i>
              <span>TRIGGER DOMAIN EXPANSION</span>
            </button>
          </div>

          {/* Interactive Techniques & Spells Selector */}
          <div className="cinema-techniques-panel">
            <div className="technique-panel-header">
              <span className="header-kanji">呪術技術</span>
              <h4>Innate Cursed Techniques</h4>
              <p>Click technique node to trigger physical impact & SFX</p>
            </div>

            <div className="techniques-list">
              {selectedChar.abilities.map((ability, idx) => {
                const isActive = activeTab === idx
                return (
                  <div
                    key={ability.name}
                    className={`technique-interactive-card ${isActive ? 'active-technique' : ''}`}
                    onClick={() => handleCastAbility(ability, idx)}
                  >
                    <div className="tech-card-header">
                      <span className="tech-idx">0{idx + 1} &bull; {ability.kanji}</span>
                      <span className="tech-name">{ability.name}</span>
                    </div>
                    <p className="tech-desc">{ability.desc}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Casting Toast Notification */}
        {castSkillName && (
          <div className="technique-cast-toast">
            <span className="cast-flame"></span>
            <span>UNLEASHED: <strong>{castSkillName}</strong></span>
          </div>
        )}

        {/* Bottom Character Switching Carousel Dock */}
        <div className="cinema-bottom-dock">
          <span className="dock-title">Select Anime Character & Domain</span>
          <div className="characters-dock-pills">
            {animeCharacters.map((char) => {
              const isSelected = selectedChar.id === char.id
              return (
                <button
                  key={char.id}
                  type="button"
                  className={`dock-char-btn ${isSelected ? 'active-dock-char' : ''}`}
                  style={{
                    '--btn-theme': char.auraColor,
                    '--btn-glow': char.glowColor
                  }}
                  onClick={() => handleSelectCharacter(char)}
                >
                  <img src={char.image} alt={char.name} className="dock-avatar-thumb" />
                  <div className="dock-char-text">
                    <span className="dock-name">{char.name}</span>
                    <span className="dock-anime">{char.anime}</span>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
