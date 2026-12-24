// Web Audio API Procedural Sound Engine for Anime Combat
class SoundFXEngine {
  constructor() {
    this.ctx = null
    this.enabled = true
  }

  init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioContext = window.AudioContext || window.webkitAudioContext
      if (AudioContext) {
        this.ctx = new AudioContext()
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume()
    }
  }

  playPortalWarp() {
    if (!this.enabled) return
    this.init()
    if (!this.ctx) return
    const now = this.ctx.currentTime
    const osc = this.ctx.createOscillator()
    const gain = this.ctx.createGain()

    osc.type = 'sawtooth'
    osc.frequency.setValueAtTime(80, now)
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.6)
    osc.frequency.exponentialRampToValueAtTime(120, now + 1.2)

    gain.gain.setValueAtTime(0.01, now)
    gain.gain.linearRampToValueAtTime(0.3, now + 0.4)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.2)

    osc.connect(gain)
    gain.connect(this.ctx.destination)
    osc.start(now)
    osc.stop(now + 1.2)
  }

  playSlash() {
    if (!this.enabled) return
    this.init()
    if (!this.ctx) return
    const now = this.ctx.currentTime
    const osc = this.ctx.createOscillator()
    const gain = this.ctx.createGain()

    osc.type = 'triangle'
    osc.frequency.setValueAtTime(900, now)
    osc.frequency.exponentialRampToValueAtTime(150, now + 0.15)

    gain.gain.setValueAtTime(0.35, now)
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15)

    osc.connect(gain)
    gain.connect(this.ctx.destination)
    osc.start(now)
    osc.stop(now + 0.15)
  }

  playBlast() {
    if (!this.enabled) return
    this.init()
    if (!this.ctx) return
    const now = this.ctx.currentTime
    const osc = this.ctx.createOscillator()
    const gain = this.ctx.createGain()

    osc.type = 'sine'
    osc.frequency.setValueAtTime(320, now)
    osc.frequency.exponentialRampToValueAtTime(60, now + 0.35)

    gain.gain.setValueAtTime(0.4, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35)

    osc.connect(gain)
    gain.connect(this.ctx.destination)
    osc.start(now)
    osc.stop(now + 0.35)
  }

  playDomainExpansion() {
    if (!this.enabled) return
    this.init()
    if (!this.ctx) return
    const now = this.ctx.currentTime
    
    // Sub-bass rumble
    const subOsc = this.ctx.createOscillator()
    const subGain = this.ctx.createGain()
    subOsc.type = 'sine'
    subOsc.frequency.setValueAtTime(140, now)
    subOsc.frequency.exponentialRampToValueAtTime(45, now + 1.8)

    subGain.gain.setValueAtTime(0.5, now)
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 2.0)

    subOsc.connect(subGain)
    subGain.connect(this.ctx.destination)
    subOsc.start(now)
    subOsc.stop(now + 2.0)

    // High shimmer
    const chime = this.ctx.createOscillator()
    const chimeGain = this.ctx.createGain()
    chime.type = 'sine'
    chime.frequency.setValueAtTime(520, now + 0.2)
    chime.frequency.exponentialRampToValueAtTime(1400, now + 1.0)
    chimeGain.gain.setValueAtTime(0.01, now + 0.2)
    chimeGain.gain.linearRampToValueAtTime(0.25, now + 0.6)
    chimeGain.gain.exponentialRampToValueAtTime(0.001, now + 1.5)

    chime.connect(chimeGain)
    chimeGain.connect(this.ctx.destination)
    chime.start(now + 0.2)
    chime.stop(now + 1.5)
  }

  playSkill() {
    if (!this.enabled) return
    this.init()
    if (!this.ctx) return
    const now = this.ctx.currentTime
    const filter = this.ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(1400, now)
    filter.frequency.exponentialRampToValueAtTime(320, now + 0.28)
    filter.connect(this.ctx.destination)

    const osc = this.ctx.createOscillator()
    const gain = this.ctx.createGain()
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(420, now)
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.26)

    gain.gain.setValueAtTime(0.18, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28)

    osc.connect(gain)
    gain.connect(filter)
    osc.start(now)
    osc.stop(now + 0.3)
  }
}

export const sfx = new SoundFXEngine()
