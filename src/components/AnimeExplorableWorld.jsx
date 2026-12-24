import { useState, useEffect, useRef } from 'react'
import { AnimeWorldGameEngine } from '../game/AnimeWorldGameEngine'
import { sfx } from '../game/soundEngine'
import confetti from 'canvas-confetti'
import './AnimeExplorableWorld.css'

export function AnimeExplorableWorld({ onExit }) {
  const canvasRef = useRef(null)
  const engineRef = useRef(null)

  const [hud, setHud] = useState({
    playerHealth: 100,
    playerMaxHealth: 100,
    playerEnergy: 40,
    playerMaxEnergy: 100,
    bossHealth: 400,
    bossMaxHealth: 400,
    bossName: 'Shadow Cursed Goliath',
    combo: 0,
    isDomainReady: false,
    isUltimateActive: false,
    lastAttackName: ''
  })

  const [soundMuted, setSoundMuted] = useState(false)

  // Initialize Game Engine on Canvas
  useEffect(() => {
    if (canvasRef.current) {
      const engine = new AnimeWorldGameEngine(canvasRef.current, (newHud) => {
        setHud((prev) => ({ ...prev, ...newHud }))
      })
      engineRef.current = engine

      return () => {
        engine.destroy()
        engineRef.current = null
      }
    }
  }, [])

  const handleToggleSound = () => {
    const next = !soundMuted
    setSoundMuted(next)
    sfx.enabled = !next
  }

  // Virtual HUD Button triggers
  const handleAttack = () => {
    if (engineRef.current) engineRef.current.basicAttack()
  }

  const handleJump = () => {
    if (engineRef.current) engineRef.current.jump()
  }

  const handleDash = () => {
    if (engineRef.current) engineRef.current.dash()
  }

  const handleSkillQ = () => {
    if (engineRef.current) engineRef.current.castSkillQ()
  }

  const handleSkillE = () => {
    if (engineRef.current) engineRef.current.castSkillE()
  }

  const handleSkillR = () => {
    if (engineRef.current) engineRef.current.castSkillR()
  }

  const handleUltimate = () => {
    if (engineRef.current && hud.isDomainReady) {
      engineRef.current.castUltimate()
      confetti({
        particleCount: 100,
        spread: 120,
        origin: { y: 0.6 }
      })
    }
  }

  return (
    <div className="anime-explorable-viewport">
      {/* 2D Action Game Canvas */}
      <canvas ref={canvasRef} className="anime-world-canvas" />

      {/* Global Header HUD */}
      <div className="game-top-bar">
        <button type="button" className="portal-exit-btn" onClick={onExit}>
          <i className="fa-solid fa-arrow-left"></i>
          <span>Exit World to Portfolio</span>
        </button>

        <div className="world-zone-badge">
          <span className="live-dot"></span>
          <span>ZONE 01: GRAND SUPERNATURAL CITY SHRINE</span>
        </div>

        <button
          type="button"
          className="audio-toggle-btn"
          onClick={handleToggleSound}
          title={soundMuted ? 'Unmute Audio' : 'Mute Audio'}
        >
          <i className={soundMuted ? 'fa-solid fa-volume-xmark' : 'fa-solid fa-volume-high'}></i>
        </button>
      </div>

      {/* Real-time Status Bars */}
      <div className="game-status-layer">
        {/* Player Status */}
        <div className="player-card-hud">
          <div className="char-name-tag">
            <span className="badge">HERO</span>
            <strong>Limitless Sorcerer</strong>
          </div>
          <div className="bar-track hp-track">
            <div
              className="bar-fill hp-fill"
              style={{ width: `${(hud.playerHealth / hud.playerMaxHealth) * 100}%` }}
            ></div>
          </div>
          <div className="bar-track energy-track">
            <div
              className="bar-fill energy-fill"
              style={{ width: `${(hud.playerEnergy / hud.playerMaxEnergy) * 100}%` }}
            ></div>
          </div>
          <span className="bar-subtext">ENERGY {hud.playerEnergy} / {hud.playerMaxEnergy}</span>
        </div>

        {/* Combo Counter */}
        {hud.combo > 0 && (
          <div className="game-combo-box">
            <span className="combo-count">{hud.combo}x</span>
            <span className="combo-title">COMBO STRIKE</span>
          </div>
        )}

        {/* Boss Status */}
        {hud.bossHealth > 0 && (
          <div className="boss-card-hud">
            <div className="char-name-tag">
              <span className="badge boss-badge">ZONE BOSS</span>
              <strong>{hud.bossName}</strong>
            </div>
            <div className="bar-track boss-hp-track">
              <div
                className="bar-fill boss-hp-fill"
                style={{ width: `${(hud.bossHealth / hud.bossMaxHealth) * 100}%` }}
              ></div>
            </div>
            <span className="bar-subtext">HP {hud.bossHealth} / {hud.bossMaxHealth}</span>
          </div>
        )}
      </div>

      {/* Cinematic Ultimate Banner Notice */}
      {hud.isUltimateActive && (
        <div className="ultimate-cinematic-banner">
          <h2>DOMAIN EXPANSION: INFINITE VOID</h2>
          <p>BOUNDLESS SENSORY OVERLOAD ACTIVATED</p>
        </div>
      )}

      {/* Desktop Controls Legend */}
      <div className="desktop-keys-guide">
        <span className="key-pill"><kbd>A</kbd><kbd>D</kbd> Run</span>
        <span className="key-pill"><kbd>W</kbd> / <kbd>Space</kbd> Jump</span>
        <span className="key-pill"><kbd>Shift</kbd> Dash</span>
        <span className="key-pill"><kbd>J</kbd> / <kbd>Click</kbd> Attack</span>
        <span className="key-pill"><kbd>Q</kbd> Lapse Blue</span>
        <span className="key-pill"><kbd>E</kbd> Reversal Red</span>
        <span className="key-pill"><kbd>R</kbd> Black Flash</span>
        <span className="key-pill"><kbd>F</kbd> Domain Expansion</span>
      </div>

      {/* Bottom Ability Dock */}
      <div className="game-bottom-hud">
        <div className="ability-button-cluster">
          <button type="button" className="action-btn basic-atk-btn" onClick={handleAttack}>
            <span className="btn-key">[J]</span>
            <span className="btn-label">Attack</span>
          </button>
          <button type="button" className="action-btn skill-btn q-skill" onClick={handleSkillQ}>
            <span className="btn-key">[Q]</span>
            <span className="btn-label">Lapse Blue</span>
          </button>
          <button type="button" className="action-btn skill-btn e-skill" onClick={handleSkillE}>
            <span className="btn-key">[E]</span>
            <span className="btn-label">Reversal Red</span>
          </button>
          <button type="button" className="action-btn skill-btn r-skill" onClick={handleSkillR}>
            <span className="btn-key">[R]</span>
            <span className="btn-label">Black Flash</span>
          </button>
          <button
            type="button"
            className={`action-btn ultimate-btn ${hud.isDomainReady ? 'ready-pulse' : 'locked'}`}
            onClick={handleUltimate}
            disabled={!hud.isDomainReady}
          >
            <span className="btn-key">[F]</span>
            <span className="btn-label">{hud.isDomainReady ? 'DOMAIN EXPANSION' : 'ENERGY 100%'}</span>
          </button>
        </div>
      </div>
    </div>
  )
}
