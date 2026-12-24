import { useState, useEffect, useRef } from 'react'
import { playableFighters } from '../game/fighterData'
import { AnimeCombatEngine } from '../game/AnimeCombatEngine'
import { sfx } from '../game/soundEngine'
import confetti from 'canvas-confetti'
import './AnimeGameModal.css'

export function AnimeGameModal({ onExit }) {
  // Phase state: 'portal' -> 'select' -> 'arena'
  const [phase, setPhase] = useState('portal')
  const [selectedFighter, setSelectedFighter] = useState(playableFighters[0])
  const [previewIdx, setPreviewIdx] = useState(0)

  // In-Game Live HUD State
  const [hudState, setHudState] = useState({
    playerHealth: 100,
    playerMaxHealth: 100,
    playerEnergy: 40,
    playerMaxEnergy: 100,
    dummyHealth: 250,
    dummyMaxHealth: 250,
    combo: 0,
    isDomainReady: false,
    isUltimateActive: false,
    lastAttackName: ''
  })

  const [soundMuted, setSoundMuted] = useState(false)
  const canvasRef = useRef(null)
  const gameEngineRef = useRef(null)
  const touchStartPos = useRef({ x: 0, y: 0 })

  // Phase 1: Dimensional Portal Flythrough
  useEffect(() => {
    sfx.playPortalWarp()
    const timer = setTimeout(() => {
      setPhase('select')
    }, 1800)
    return () => clearTimeout(timer)
  }, [])

  // Initialize Game Engine when entering Arena phase
  useEffect(() => {
    if (phase === 'arena' && canvasRef.current) {
      const engine = new AnimeCombatEngine(
        canvasRef.current,
        selectedFighter,
        (updatedHud) => {
          setHudState((prev) => ({ ...prev, ...updatedHud }))
        }
      )
      gameEngineRef.current = engine

      return () => {
        engine.destroy()
        gameEngineRef.current = null
      }
    }
  }, [phase, selectedFighter])

  const handleStartGame = (fighter) => {
    setSelectedFighter(fighter)
    sfx.playBlast()
    setPhase('arena')
  }

  const handleToggleMute = () => {
    const nextState = !soundMuted
    setSoundMuted(nextState)
    sfx.enabled = !nextState
  }

  // Mobile Virtual Controls Trigger
  const handleVirtualAttack = () => {
    if (gameEngineRef.current) gameEngineRef.current.triggerBasicAttack()
  }

  const handleVirtualAbility = (idx) => {
    if (gameEngineRef.current) gameEngineRef.current.triggerAbility(idx)
  }

  const handleVirtualUltimate = () => {
    if (gameEngineRef.current) {
      gameEngineRef.current.triggerUltimate()
      confetti({
        particleCount: 80,
        spread: 100,
        origin: { y: 0.6 }
      })
    }
  }

  const handleVirtualJump = () => {
    if (gameEngineRef.current) gameEngineRef.current.handleJump()
  }

  const handleVirtualDodge = () => {
    if (gameEngineRef.current) gameEngineRef.current.handleDodge()
  }

  // Touch joystick handlers
  const handleTouchStart = (e) => {
    const touch = e.touches[0]
    touchStartPos.current = { x: touch.clientX, y: touch.clientY }
  }

  const handleTouchMove = (e) => {
    const touch = e.touches[0]
    const dx = touch.clientX - touchStartPos.current.x
    const dy = touch.clientY - touchStartPos.current.y
    const maxDist = 50
    const normX = Math.max(-1, Math.min(1, dx / maxDist))
    const normY = Math.max(-1, Math.min(1, dy / maxDist))

    if (gameEngineRef.current) {
      gameEngineRef.current.setVirtualMovement(normX, normY)
    }
  }

  const handleTouchEnd = () => {
    if (gameEngineRef.current) {
      gameEngineRef.current.setVirtualMovement(0, 0)
    }
  }

  return (
    <div className="anime-game-viewport">
      {/* Sound & Exit Floating Global Buttons */}
      <div className="game-global-controls">
        <button
          type="button"
          className="game-exit-btn"
          onClick={onExit}
          title="Return to Portfolio"
        >
          <i className="fa-solid fa-arrow-left"></i>
          <span>Exit Dimension</span>
        </button>

        <button
          type="button"
          className="game-sound-btn"
          onClick={handleToggleMute}
          title={soundMuted ? 'Unmute Audio' : 'Mute Audio'}
        >
          <i className={soundMuted ? 'fa-solid fa-volume-xmark' : 'fa-solid fa-volume-high'}></i>
        </button>
      </div>

      {/* ===================================================================
          PHASE 1: DIMENSIONAL TEAR & VORTEX PORTAL
          =================================================================== */}
      {phase === 'portal' && (
        <div className="portal-phase-layer">
          <div className="portal-rift-center">
            <div className="rift-flame-1"></div>
            <div className="rift-flame-2"></div>
            <div className="portal-hyper-text">
              <span className="kanji-warp">領域展開</span>
              <h2>DIMENSION RIFT OPENING...</h2>
              <p>Entering the Multiverse Combat Arena</p>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================
          PHASE 2: CHARACTER SELECTION CHAMBER
          =================================================================== */}
      {phase === 'select' && (
        <div className="select-phase-layer">
          <div className="select-header">
            <div className="select-badge">
              <span className="pulse-dot"></span>
              <span>PHASE 2: CHOOSE COMBAT VESSEL</span>
            </div>
            <h1>SELECT INNATE TECHNIQUE</h1>
            <p>Original stylized anime vessels engineered for real-time 3D combat</p>
          </div>

          <div className="fighter-cards-grid">
            {playableFighters.map((f, idx) => {
              const isSelected = previewIdx === idx
              return (
                <div
                  key={f.id}
                  className={`fighter-card-box ${isSelected ? 'active-preview' : ''}`}
                  style={{
                    '--card-theme': f.themeColor,
                    '--card-glow': f.glowColor
                  }}
                  onClick={() => {
                    setPreviewIdx(idx)
                    sfx.playSlash()
                  }}
                >
                  <div className="card-top-tag">
                    <span className="card-kanji">{f.kanji}</span>
                    <span className="card-index">0{idx + 1}</span>
                  </div>

                  <div className="card-avatar-preview">
                    <div
                      className="avatar-orb-glow"
                      style={{
                        background: `radial-gradient(circle, #fff 0%, ${f.themeColor} 70%, transparent 100%)`
                      }}
                    >
                      <i className="fa-solid fa-bolt"></i>
                    </div>
                  </div>

                  <h3 className="card-technique-title">{f.techniqueName}</h3>
                  <span className="card-class-sub">{f.classTitle}</span>

                  <p className="card-lore-text">{f.lore}</p>

                  <div className="card-stats-row">
                    <div className="stat-pill">
                      <span>ATK</span>
                      <strong>{f.stats.attack}</strong>
                    </div>
                    <div className="stat-pill">
                      <span>SPD</span>
                      <strong>{f.stats.speed}</strong>
                    </div>
                    <div className="stat-pill">
                      <span>NRG</span>
                      <strong>{f.stats.energyRate}%</strong>
                    </div>
                  </div>

                  <div className="card-abilities-preview">
                    {f.abilities.map((ab) => (
                      <span key={ab.key} className="ab-badge">
                        [{ab.key}] {ab.name}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    className="select-deploy-btn"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleStartGame(f)
                    }}
                  >
                    <span>Deploy to Arena</span>
                    <i className="fa-solid fa-chevron-right"></i>
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* ===================================================================
          PHASE 3: FULL 3D ANIME COMBAT ARENA
          =================================================================== */}
      {phase === 'arena' && (
        <div className="arena-phase-layer">
          {/* Three.js Canvas Element */}
          <canvas ref={canvasRef} className="game-3d-canvas" />

          {/* Desktop & Mobile Interactive Combat HUD */}
          <div className="combat-hud-overlay">
            {/* Top HUD: Health & Boss Meter */}
            <div className="hud-top-bar">
              {/* Player Vessel Status */}
              <div className="hud-status-panel player-panel">
                <div className="status-name-row">
                  <span className="panel-tag">VESSEL</span>
                  <strong>{selectedFighter.techniqueName}</strong>
                </div>
                <div className="health-bar-container">
                  <div
                    className="health-bar-fill"
                    style={{
                      width: `${(hudState.playerHealth / hudState.playerMaxHealth) * 100}%`
                    }}
                  ></div>
                </div>
                <div className="energy-bar-container">
                  <div
                    className="energy-bar-fill"
                    style={{
                      width: `${(hudState.playerEnergy / hudState.playerMaxEnergy) * 100}%`,
                      backgroundColor: selectedFighter.themeColor
                    }}
                  ></div>
                  <span className="energy-label">
                    ENERGY {hudState.playerEnergy} / {hudState.playerMaxEnergy}
                  </span>
                </div>
              </div>

              {/* Combo Counter & Last Attack */}
              {hudState.combo > 0 && (
                <div className="hud-combo-counter">
                  <span className="combo-num">{hudState.combo}x</span>
                  <span className="combo-label">COMBO HIT</span>
                </div>
              )}

              {/* Training Dummy Boss Status */}
              <div className="hud-status-panel dummy-panel">
                <div className="status-name-row">
                  <span className="panel-tag">TARGET</span>
                  <strong>Cursed Combat Dummy</strong>
                </div>
                <div className="health-bar-container boss-health">
                  <div
                    className="health-bar-fill boss-fill"
                    style={{
                      width: `${(hudState.dummyHealth / hudState.dummyMaxHealth) * 100}%`
                    }}
                  ></div>
                </div>
                <div className="dummy-hp-label">
                  HP {hudState.dummyHealth} / {hudState.dummyMaxHealth}
                </div>
              </div>
            </div>

            {/* Cinematic Ultimate Banner Notice */}
            {hudState.isUltimateActive && (
              <div className="cinematic-ultimate-banner">
                <span className="domain-flame"></span>
                <h2>{selectedFighter.ultimate.name}</h2>
                <p>BOUNDLESS SENSORY OVERLOAD ACTIVATED</p>
              </div>
            )}

            {/* Desktop Controls Legend */}
            <div className="desktop-controls-legend">
              <div className="control-chip"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> Move</div>
              <div className="control-chip"><kbd>L-Click</kbd> Attack</div>
              <div className="control-chip"><kbd>Space</kbd> Jump</div>
              <div className="control-chip"><kbd>Shift</kbd> Flash Dodge</div>
              <div className="control-chip"><kbd>Q</kbd><kbd>E</kbd><kbd>R</kbd> Techniques</div>
              <div className="control-chip"><kbd>F</kbd> Domain Expansion</div>
            </div>

            {/* Bottom Dock: Interactive Ability Keypad / Buttons */}
            <div className="hud-bottom-dock">
              {/* Special Abilities */}
              <div className="ability-deck">
                {selectedFighter.abilities.map((ab, idx) => (
                  <button
                    key={ab.key}
                    type="button"
                    className="hud-ability-btn"
                    style={{ '--ab-color': ab.color }}
                    onClick={() => handleVirtualAbility(idx)}
                  >
                    <span className="key-letter">{ab.key}</span>
                    <span className="ab-name">{ab.name}</span>
                  </button>
                ))}

                {/* Ultimate Domain Expansion Button */}
                <button
                  type="button"
                  className={`hud-ultimate-btn ${hudState.isDomainReady ? 'domain-ready-pulse' : 'locked'}`}
                  style={{ '--domain-color': selectedFighter.themeColor }}
                  onClick={handleVirtualUltimate}
                  disabled={!hudState.isDomainReady}
                >
                  <i className="fa-solid fa-infinity"></i>
                  <div className="ult-text-col">
                    <span className="ult-key">[F] DOMAIN EXPANSION</span>
                    <span className="ult-status">
                      {hudState.isDomainReady ? 'READY TO EXPAND' : 'BUILD 100% ENERGY'}
                    </span>
                  </div>
                </button>
              </div>
            </div>

            {/* Mobile Virtual Touch Controls */}
            <div className="mobile-touch-controls">
              {/* Virtual Joystick Touchpad */}
              <div
                className="virtual-joystick-zone"
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
              >
                <div className="joystick-knob">
                  <i className="fa-solid fa-arrows-up-down-left-right"></i>
                </div>
              </div>

              {/* Mobile Action Buttons */}
              <div className="virtual-actions-grid">
                <button
                  type="button"
                  className="v-btn v-jump"
                  onTouchStart={handleVirtualJump}
                >
                  JUMP
                </button>
                <button
                  type="button"
                  className="v-btn v-dodge"
                  onTouchStart={handleVirtualDodge}
                >
                  DODGE
                </button>
                <button
                  type="button"
                  className="v-btn v-attack"
                  onTouchStart={handleVirtualAttack}
                >
                  ATK
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
