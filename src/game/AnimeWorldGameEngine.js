import { sfx } from './soundEngine'

/**
 * Removes baked-in dark grey/black checkerboard backgrounds from opaque JPG sprites
 * using a border-seeded flood-fill so dark clothing/armor inside the bright aura outline stays intact.
 */
function stripExteriorCheckerboard(img, options = {}) {
  const maxLum = options.maxLum ?? 68
  const maxSat = options.maxSat ?? 24
  const w = img.naturalWidth
  const h = img.naturalHeight
  if (!w || !h) return img

  const off = document.createElement('canvas')
  off.width = w
  off.height = h
  const ctx = off.getContext('2d', { willReadFrequently: true })
  ctx.drawImage(img, 0, 0)
  const imageData = ctx.getImageData(0, 0, w, h)
  const d = imageData.data
  const visited = new Uint8Array(w * h)
  const queue = new Int32Array(w * h)
  let head = 0
  let tail = 0

  const isBg = (idx) => {
    const p = idx * 4
    const r = d[p]
    const g = d[p + 1]
    const b = d[p + 2]
    const max = Math.max(r, g, b)
    const min = Math.min(r, g, b)
    const lum = (r + g + b) / 3
    return lum <= maxLum && (max - min) <= maxSat
  }

  const push = (idx) => {
    if (!visited[idx] && isBg(idx)) {
      visited[idx] = 1
      queue[tail++] = idx
    }
  }

  for (let x = 0; x < w; x++) {
    push(x)
    push((h - 1) * w + x)
  }
  for (let y = 1; y < h - 1; y++) {
    push(y * w)
    push(y * w + (w - 1))
  }

  while (head < tail) {
    const idx = queue[head++]
    d[idx * 4 + 3] = 0
    const x = idx % w
    const y = (idx - x) / w
    if (x > 0) push(idx - 1)
    if (x < w - 1) push(idx + 1)
    if (y > 0) push(idx - w)
    if (y < h - 1) push(idx + w)
  }

  ctx.putImageData(imageData, 0, 0)
  return off
}

// 2D Canvas Sprite-Based Real Anime Combat & World Exploration Game Engine
export class AnimeWorldGameEngine {
  constructor(canvas, onUpdateUI) {
    this.canvas = canvas
    this.ctx = canvas.getContext('2d')
    this.onUpdateUI = onUpdateUI

    this.animationId = null
    this.lastTime = performance.now()

    // World & Camera bounds
    this.worldWidth = 2400
    this.worldHeight = 1000
    this.camera = { x: 0, y: 0 }

    // Responsive floor Y (updated on resize so player feet always clear bottom HUD)
    this.groundY = 560

    // Player State
    this.player = {
      x: 300,
      y: this.groundY - 130,
      vx: 0,
      vy: 0,
      width: 96,
      height: 130,
      facing: 1, // 1: right, -1: left
      isGrounded: true,
      isDashing: false,
      dashCooldown: 0,
      skillCooldowns: { q: 0, e: 0, r: 0 },
      state: 'idle', // idle, run, jump, attack, skill_q, skill_e, skill_r, ultimate
      animFrame: 0,
      animTimer: 0,
      health: 100,
      maxHealth: 100,
      energy: 40,
      maxEnergy: 100,
      combo: 0,
      comboTimer: 0,
      unlockedSkills: ['Q', 'E', 'R', 'F']
    }

    // Boss & Enemies
    this.boss = {
      x: 1550,
      y: this.groundY - 210,
      vx: 0,
      vy: 0,
      width: 190,
      height: 210,
      facing: -1,
      health: 400,
      maxHealth: 400,
      isAttacking: false,
      attackCooldown: 120,
      hitFlash: 0,
      name: 'Shadow Cursed Goliath'
    }

    // Training Dummies & Minions in World
    this.dummies = [
      { x: 750, y: this.groundY - 110, width: 62, height: 110, health: 100, maxHealth: 100, hitFlash: 0, name: 'Cursed Straw Dummy' },
      { x: 1150, y: this.groundY - 110, width: 62, height: 110, health: 100, maxHealth: 100, hitFlash: 0, name: 'Spirit Shrine Guardian' }
    ]

    // Collectible Energy Runes scattered in the world
    this.collectibles = [
      { x: 550, y: this.groundY - 40, radius: 14, collected: false, color: '#38bdf8', label: 'Cursed Orb' },
      { x: 950, y: this.groundY - 110, radius: 14, collected: false, color: '#a855f7', label: 'Shadow Shard' },
      { x: 1380, y: this.groundY - 50, radius: 14, collected: false, color: '#fbbf24', label: 'Nika Sun Rune' },
      { x: 1950, y: this.groundY - 40, radius: 16, collected: false, color: '#fb7185', label: 'Domain Core' }
    ]

    // Active Combat Hitboxes & Visual Attack Slashes
    this.projectiles = []
    this.slashEffects = []
    this.floatingTexts = []
    this.impactParticles = []
    this.cherryPetals = []

    // Controls
    this.keys = { left: false, right: false, up: false, down: false, space: false, shift: false }

    // Load Game Textures & strip baked-in fake checkerboard backgrounds on offscreen canvas
    this.bgImage = new Image()
    this.bgImage.src = '/assets/anime/anime_city_shrine_1790664093818.jpg'

    this.spritesCanvas = null
    this.spritesImage = new Image()
    this.spritesImage.onload = () => {
      try {
        this.spritesCanvas = stripExteriorCheckerboard(this.spritesImage, { maxLum: 66, maxSat: 26 })
      } catch {
        this.spritesCanvas = null
      }
    }
    this.spritesImage.src = '/assets/anime/anime_cel_hero_sprites_1790664178077.jpg'

    this.bossCanvas = null
    this.bossImage = new Image()
    this.bossImage.onload = () => {
      try {
        this.bossCanvas = stripExteriorCheckerboard(this.bossImage, { maxLum: 66, maxSat: 26 })
      } catch {
        this.bossCanvas = null
      }
    }
    this.bossImage.src = '/assets/anime/cursed_demon_boss_1790664305803.jpg'

    this.initWorld()
  }

  initWorld() {
    // Generate atmospheric falling cherry blossom petals
    for (let i = 0; i < 60; i++) {
      this.cherryPetals.push({
        x: Math.random() * this.worldWidth,
        y: Math.random() * this.worldHeight,
        size: Math.random() * 6 + 4,
        speedX: Math.random() * 1.5 + 0.5,
        speedY: Math.random() * 1.8 + 1,
        angle: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.05
      })
    }

    this.setupListeners()
    this.animate(performance.now())
  }

  setupListeners() {
    this.handleKeyDown = (e) => {
      const k = e.key.toLowerCase()
      if (['arrowleft', 'arrowright', 'arrowup', 'arrowdown', ' '].includes(k)) {
        e.preventDefault()
      }
      if (k === 'a' || k === 'arrowleft') this.keys.left = true
      if (k === 'd' || k === 'arrowright') this.keys.right = true
      if (k === 'w' || k === 'arrowup' || k === ' ') this.jump()
      if (k === 'shift') this.dash()
      if (k === 'j') this.basicAttack()
      if (k === 'q') this.castSkillQ()
      if (k === 'e') this.castSkillE()
      if (k === 'r') this.castSkillR()
      if (k === 'f') this.castUltimate()
    }

    this.handleKeyUp = (e) => {
      const k = e.key.toLowerCase()
      if (k === 'a' || k === 'arrowleft') this.keys.left = false
      if (k === 'd' || k === 'arrowright') this.keys.right = false
    }

    this.handleMouseDown = (e) => {
      // Only trigger basic attacks when clicking directly on the canvas, never on HUD buttons
      if (e.button === 0 && e.target === this.canvas) {
        this.basicAttack()
      }
    }

    this.handleResize = () => {
      this.canvas.width = window.innerWidth
      this.canvas.height = window.innerHeight
      this.groundY = Math.max(380, Math.min(window.innerHeight - 120, Math.round(window.innerHeight * 0.8)))
      if (this.player.isGrounded) {
        this.player.y = this.groundY - this.player.height
      }
      this.boss.y = this.groundY - this.boss.height
      this.dummies.forEach((d) => { d.y = this.groundY - d.height })
      const runeOffsets = [45, 120, 65, 50]
      this.collectibles.forEach((c, idx) => { c.y = this.groundY - (runeOffsets[idx] || 50) })
    }

    window.addEventListener('keydown', this.handleKeyDown)
    window.addEventListener('keyup', this.handleKeyUp)
    window.addEventListener('mousedown', this.handleMouseDown)
    window.addEventListener('resize', this.handleResize)
    this.handleResize()
  }

  // --- Locomotion & Physics ---
  jump() {
    if (this.player.isGrounded && this.player.state !== 'ultimate') {
      this.player.vy = -18
      this.player.isGrounded = false
      this.player.state = 'jump'
      sfx.playSlash()
      this.spawnJumpRing(this.player.x, this.player.y + this.player.height)
    }
  }

  dash() {
    if (this.player.dashCooldown <= 0 && this.player.state !== 'ultimate') {
      this.player.isDashing = true
      this.player.vx = this.player.facing * 28
      this.player.dashCooldown = 40
      sfx.playSlash()

      // Spawn dash ghost trail
      for (let i = 0; i < 3; i++) {
        this.spawnGhostParticle(this.player.x - this.player.facing * (i * 25), this.player.y)
      }

      setTimeout(() => {
        this.player.isDashing = false
      }, 160)
    }
  }

  basicAttack() {
    if (this.player.state === 'ultimate') return
    this.player.state = 'attack'
    this.player.animTimer = 0
    sfx.playSlash()

    // Add Energy & Combo
    this.gainEnergy(12)
    this.incrementCombo()

    // Create front sword slash wave hitbox
    const slashX = this.player.facing === 1 ? this.player.x + 60 : this.player.x - 120
    this.slashEffects.push({
      x: slashX,
      y: this.player.y + 20,
      width: 140,
      height: 90,
      facing: this.player.facing,
      life: 14,
      maxLife: 14,
      color: '#00e5ff',
      damage: 25,
      name: 'Katana Cleave'
    })

    setTimeout(() => {
      if (this.player.state === 'attack') this.player.state = 'idle'
    }, 280)
  }

  // Skill Q: Lapse Blue Gravity Vortex
  castSkillQ() {
    if (this.player.state === 'ultimate' || this.player.skillCooldowns.q > 0) return
    this.player.skillCooldowns.q = 55
    this.player.state = 'skill_q'
    sfx.playBlast()
    this.gainEnergy(14)
    this.incrementCombo()

    this.projectiles.push({
      x: this.player.x + (this.player.facing === 1 ? 80 : -80),
      y: this.player.y + 52,
      vx: this.player.facing * 14,
      radius: 30,
      life: 55,
      damage: 40,
      color: '#38bdf8',
      name: 'Lapse: Blue Vortex'
    })

    setTimeout(() => {
      if (this.player.state === 'skill_q') this.player.state = 'idle'
    }, 320)
  }

  // Skill E: Reversal Red Shockwave
  castSkillE() {
    if (this.player.state === 'ultimate' || this.player.skillCooldowns.e > 0) return
    this.player.skillCooldowns.e = 80
    this.player.state = 'skill_e'
    sfx.playBlast()
    this.gainEnergy(16)
    this.incrementCombo()

    this.slashEffects.push({
      x: this.player.facing === 1 ? this.player.x + 55 : this.player.x - 165,
      y: this.player.y - 10,
      width: 210,
      height: 150,
      facing: this.player.facing,
      life: 20,
      maxLife: 20,
      color: '#fb7185',
      damage: 55,
      name: 'Reversal: Red Burst'
    })

    setTimeout(() => {
      if (this.player.state === 'skill_e') this.player.state = 'idle'
    }, 360)
  }

  // Skill R: Black Flash Spatial Distortion
  castSkillR() {
    if (this.player.state === 'ultimate' || this.player.skillCooldowns.r > 0) return
    this.player.skillCooldowns.r = 120
    this.player.state = 'skill_r'
    sfx.playBlast()
    this.gainEnergy(20)
    this.incrementCombo()

    // Teleport dash forward & impact
    this.player.x += this.player.facing * 165
    this.slashEffects.push({
      x: this.player.x - 55,
      y: this.player.y - 20,
      width: 195,
      height: 155,
      facing: this.player.facing,
      life: 22,
      maxLife: 22,
      color: '#fbbf24',
      damage: 80,
      name: 'BLACK FLASH (黒閃)'
    })

    setTimeout(() => {
      if (this.player.state === 'skill_r') this.player.state = 'idle'
    }, 420)
  }

  // Ultimate F: Domain Expansion Infinite Void
  castUltimate() {
    if (this.player.energy < 100 || this.player.state === 'ultimate') return
    this.player.state = 'ultimate'
    this.player.energy = 0
    sfx.playDomainExpansion()

    // Massive screen AOE damage
    this.floatingTexts.push({
      x: this.player.x,
      y: this.player.y - 80,
      text: 'DOMAIN EXPANSION: INFINITE VOID',
      color: '#00e5ff',
      scale: 2.2,
      life: 100
    })

    // Hit all enemies in arena
    setTimeout(() => {
      if (this.boss.health > 0) {
        this.hitBoss(160, 'Infinite Void Sensory Overload')
      }
      this.dummies.forEach((d) => this.hitDummy(d, 100, 'Infinite Void'))
    }, 600)

    setTimeout(() => {
      this.player.state = 'idle'
      this.updateHUD()
    }, 3200)
  }

  gainEnergy(amt) {
    this.player.energy = Math.min(this.player.maxEnergy, this.player.energy + amt)
    this.updateHUD()
  }

  incrementCombo() {
    this.player.combo += 1
    this.player.comboTimer = 180
    this.updateHUD()
  }

  hitDummy(dummy, dmg, atkName) {
    dummy.health = Math.max(0, dummy.health - dmg)
    dummy.hitFlash = 8
    sfx.playSlash()

    this.floatingTexts.push({
      x: dummy.x + 20,
      y: dummy.y - 20,
      text: `-${dmg}`,
      color: '#ff2d55',
      scale: 1.4,
      life: 45
    })

    if (dummy.health <= 0) {
      this.gainEnergy(35)
      setTimeout(() => {
        dummy.health = dummy.maxHealth
      }, 2500)
    }
  }

  hitBoss(dmg, atkName) {
    this.boss.health = Math.max(0, this.boss.health - dmg)
    this.boss.hitFlash = 12
    sfx.playBlast()

    this.floatingTexts.push({
      x: this.boss.x + 50,
      y: this.boss.y - 40,
      text: `CRITICAL -${dmg}!`,
      color: '#ffbd2e',
      scale: 1.8,
      life: 55
    })

    if (this.boss.health <= 0) {
      this.floatingTexts.push({
        x: this.boss.x,
        y: this.boss.y - 90,
        text: 'CURSED GOLIATH DEFEATED! DIMENSION CLEARED!',
        color: '#10b981',
        scale: 2.0,
        life: 140
      })
      setTimeout(() => {
        this.boss.health = this.boss.maxHealth
      }, 5000)
    }

    this.updateHUD(atkName)
  }

  spawnGhostParticle(x, y) {
    this.impactParticles.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 2,
      vy: (Math.random() - 0.5) * 2,
      radius: Math.random() * 20 + 10,
      alpha: 0.6,
      color: '#00e5ff',
      life: 20
    })
  }

  spawnJumpRing(x, y) {
    this.impactParticles.push({
      x,
      y,
      vx: 0,
      vy: 0,
      radius: 5,
      maxRadius: 45,
      alpha: 0.8,
      color: '#00e5ff',
      isRing: true,
      life: 18
    })
  }

  updateHUD(lastAtk = '') {
    if (this.onUpdateUI) {
      this.onUpdateUI({
        playerHealth: this.player.health,
        playerMaxHealth: this.player.maxHealth,
        playerEnergy: this.player.energy,
        playerMaxEnergy: this.player.maxEnergy,
        bossHealth: this.boss.health,
        bossMaxHealth: this.boss.maxHealth,
        bossName: this.boss.name,
        combo: this.player.combo,
        isDomainReady: this.player.energy >= 100,
        isUltimateActive: this.player.state === 'ultimate',
        lastAttackName: lastAtk
      })
    }
  }

  // --- Main Tick Engine ---
  animate(timestamp) {
    this.animationId = requestAnimationFrame((t) => this.animate(t))
    const dt = (timestamp - this.lastTime) / 1000
    this.lastTime = timestamp

    this.update(dt)
    this.render()
  }

  update(dt) {
    // Normalize frame delta to 60fps baseline so physics match across 60Hz/120Hz/144Hz monitors
    const step = Math.min(Math.max(dt || 1 / 60, 0.001) * 60, 2.5)
    const floorTop = this.groundY - this.player.height

    // 1. Locomotion Movement & Gravity
    if (this.player.state !== 'ultimate') {
      if (this.keys.left) {
        this.player.vx = -7.5
        this.player.facing = -1
        if (this.player.isGrounded && this.player.state !== 'attack') this.player.state = 'run'
      } else if (this.keys.right) {
        this.player.vx = 7.5
        this.player.facing = 1
        if (this.player.isGrounded && this.player.state !== 'attack') this.player.state = 'run'
      } else if (!this.player.isDashing) {
        this.player.vx *= Math.pow(0.75, step)
        if (this.player.isGrounded && this.player.state === 'run') this.player.state = 'idle'
      }

      // Gravity
      this.player.y += this.player.vy * step
      this.player.x += this.player.vx * step

      if (this.player.y < floorTop) {
        this.player.vy += 0.85 * step
        this.player.isGrounded = false
      } else {
        this.player.y = floorTop
        this.player.vy = 0
        this.player.isGrounded = true
      }

      // Constrain inside world bounds
      this.player.x = Math.max(50, Math.min(this.worldWidth - 120, this.player.x))
    }

    if (this.player.dashCooldown > 0) this.player.dashCooldown = Math.max(0, this.player.dashCooldown - step)
    if (this.player.skillCooldowns.q > 0) this.player.skillCooldowns.q = Math.max(0, this.player.skillCooldowns.q - step)
    if (this.player.skillCooldowns.e > 0) this.player.skillCooldowns.e = Math.max(0, this.player.skillCooldowns.e - step)
    if (this.player.skillCooldowns.r > 0) this.player.skillCooldowns.r = Math.max(0, this.player.skillCooldowns.r - step)

    // Combo decay
    if (this.player.comboTimer > 0) {
      this.player.comboTimer -= step
      if (this.player.comboTimer <= 0) {
        this.player.combo = 0
        this.updateHUD()
      }
    }

    // 2. Camera follows player smoothly
    const targetCamX = this.player.x - this.canvas.width * 0.4
    this.camera.x += (targetCamX - this.camera.x) * Math.min(0.1 * step, 1)
    this.camera.x = Math.max(0, Math.min(Math.max(0, this.worldWidth - this.canvas.width), this.camera.x))

    // 3. Boss AI
    if (this.boss.health > 0) {
      const distToPlayer = this.player.x - this.boss.x
      this.boss.facing = distToPlayer > 0 ? 1 : -1

      // Move toward player if in range
      if (Math.abs(distToPlayer) > 140 && Math.abs(distToPlayer) < 800) {
        this.boss.x += this.boss.facing * 2.2 * step
      } else if (Math.abs(distToPlayer) <= 140) {
        // Boss Attack
        if (this.boss.attackCooldown <= 0) {
          this.boss.attackCooldown = 140
          sfx.playSlash()
          this.player.health = Math.max(0, this.player.health - 20)
          this.floatingTexts.push({
            x: this.player.x,
            y: this.player.y - 20,
            text: '-20 HP',
            color: '#fb7185',
            scale: 1.3,
            life: 40
          })
          this.updateHUD()
        }
      }
      if (this.boss.attackCooldown > 0) this.boss.attackCooldown -= step
      if (this.boss.hitFlash > 0) this.boss.hitFlash -= step
    }

    // 4. Update Collectibles
    this.collectibles.forEach((c) => {
      if (!c.collected) {
        const dx = this.player.x + 40 - c.x
        const dy = this.player.y + 60 - c.y
        if (Math.sqrt(dx * dx + dy * dy) < 60) {
          c.collected = true
          this.gainEnergy(30)
          sfx.playBlast()
          this.floatingTexts.push({
            x: c.x,
            y: c.y - 20,
            text: `+30 ENERGY (${c.label})`,
            color: c.color,
            scale: 1.5,
            life: 50
          })
        }
      }
    })

    // 5. Update Projectiles & Slashes Hitboxes
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i]
      p.x += p.vx
      p.life -= 1

      // Check collision with boss
      if (this.boss.health > 0 && Math.abs(p.x - (this.boss.x + 80)) < p.radius + 80) {
        this.hitBoss(p.damage, p.name)
        p.life = 0
      }

      // Check collision with dummies
      this.dummies.forEach((d) => {
        if (Math.abs(p.x - (d.x + 35)) < p.radius + 35) {
          this.hitDummy(d, p.damage, p.name)
          p.life = 0
        }
      })

      if (p.life <= 0) this.projectiles.splice(i, 1)
    }

    for (let i = this.slashEffects.length - 1; i >= 0; i--) {
      const s = this.slashEffects[i]
      s.life -= 1

      // Check boss hit on first frame
      if (s.life === s.maxLife - 1) {
        if (this.boss.health > 0 && Math.abs(s.x + s.width * 0.5 - (this.boss.x + 80)) < s.width * 0.5 + 80) {
          this.hitBoss(s.damage, s.name)
        }
        this.dummies.forEach((d) => {
          if (Math.abs(s.x + s.width * 0.5 - (d.x + 35)) < s.width * 0.5 + 35) {
            this.hitDummy(d, s.damage, s.name)
          }
        })
      }

      if (s.life <= 0) this.slashEffects.splice(i, 1)
    }

    // 6. Cherry Petals
    this.cherryPetals.forEach((petal) => {
      petal.x += petal.speedX
      petal.y += petal.speedY
      petal.angle += petal.rotSpeed
      if (petal.x > this.worldWidth) petal.x = 0
      if (petal.y > this.worldHeight) petal.y = 0
    })
  }

  // --- Render 2D Anime Canvas ---
  render() {
    const { ctx, canvas } = this
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    ctx.save()
    // Translate by Camera
    ctx.translate(-this.camera.x, 0)

    // 1. Parallax Anime World Shrine Background scaled cleanly to viewport height
    if (this.bgImage.complete && this.bgImage.naturalWidth > 0) {
      const bgHeight = Math.max(canvas.height, 700)
      ctx.drawImage(this.bgImage, 0, 0, this.worldWidth, bgHeight)
    } else {
      ctx.fillStyle = '#07090f'
      ctx.fillRect(0, 0, this.worldWidth, canvas.height)
    }

    // 2. Subtle grounded vignette horizon strip (replaces flat neon slab)
    const groundGrad = ctx.createLinearGradient(0, this.groundY - 24, 0, canvas.height)
    groundGrad.addColorStop(0, 'rgba(7, 9, 15, 0)')
    groundGrad.addColorStop(0.28, 'rgba(7, 9, 15, 0.55)')
    groundGrad.addColorStop(1, 'rgba(7, 9, 15, 0.88)')
    ctx.fillStyle = groundGrad
    ctx.fillRect(0, this.groundY - 24, this.worldWidth, canvas.height - (this.groundY - 24))

    // Crisp subtle floor contact line
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.22)'
    ctx.lineWidth = 1.5
    ctx.beginPath()
    ctx.moveTo(0, this.groundY)
    ctx.lineTo(this.worldWidth, this.groundY)
    ctx.stroke()

    // 3. Render Collectible Runes
    this.collectibles.forEach((c) => {
      if (!c.collected) {
        ctx.save()
        ctx.beginPath()
        ctx.arc(c.x, c.y, c.radius, 0, Math.PI * 2)
        ctx.fillStyle = c.color
        ctx.shadowBlur = 16
        ctx.shadowColor = c.color
        ctx.fill()
        ctx.strokeStyle = '#ffffff'
        ctx.lineWidth = 1.5
        ctx.stroke()
        ctx.restore()
      }
    })

    // 4. Render Stylized Shrine Training Dummies
    this.dummies.forEach((d) => {
      ctx.save()
      const cx = d.x + d.width / 2
      // Ground shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.45)'
      ctx.beginPath()
      ctx.ellipse(cx, this.groundY + 2, 32, 7, 0, 0, Math.PI * 2)
      ctx.fill()

      // Wooden post
      ctx.fillStyle = d.hitFlash > 0 ? '#ffffff' : '#573c28'
      ctx.fillRect(cx - 6, d.y + 52, 12, d.height - 52)
      // Crossbar arms
      ctx.fillRect(d.x + 6, d.y + 36, d.width - 12, 10)
      // Straw torso
      ctx.fillStyle = d.hitFlash > 0 ? '#ffffff' : '#85583a'
      ctx.beginPath()
      ctx.roundRect(d.x + 12, d.y + 26, d.width - 24, 42, 10)
      ctx.fill()
      // Head
      ctx.fillStyle = d.hitFlash > 0 ? '#ffffff' : '#a16c47'
      ctx.beginPath()
      ctx.arc(cx, d.y + 15, 14, 0, Math.PI * 2)
      ctx.fill()
      // Shrine ribbon
      ctx.fillStyle = '#be123c'
      ctx.fillRect(d.x + 14, d.y + 32, d.width - 28, 6)

      // Name & crisp HP Bar
      ctx.fillStyle = '#e2e8f0'
      ctx.font = '600 11px "Inter", sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText(d.name, cx, d.y - 16)
      ctx.fillStyle = 'rgba(255,255,255,0.16)'
      ctx.fillRect(d.x, d.y - 10, d.width, 5)
      ctx.fillStyle = '#fb7185'
      ctx.fillRect(d.x, d.y - 10, d.width * (d.health / d.maxHealth), 5)
      ctx.restore()
      if (d.hitFlash > 0) d.hitFlash -= 1
    })

    // 5. Render Boss (Shadow Cursed Goliath) with checkerboard stripped
    if (this.boss.health > 0) {
      const bossSrc = this.bossCanvas || (this.bossImage.complete && this.bossImage.naturalWidth > 0 ? this.bossImage : null)
      ctx.save()
      // Ground shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.52)'
      ctx.beginPath()
      ctx.ellipse(this.boss.x + this.boss.width / 2, this.groundY + 4, 82, 14, 0, 0, Math.PI * 2)
      ctx.fill()
      if (bossSrc) {
        if (this.boss.hitFlash > 0) {
          ctx.filter = 'brightness(2.2)'
        }
        if (this.boss.facing === 1) {
          ctx.translate(this.boss.x + this.boss.width, this.boss.y)
          ctx.scale(-1, 1)
          ctx.drawImage(bossSrc, 0, 0, this.boss.width, this.boss.height)
        } else {
          ctx.drawImage(bossSrc, this.boss.x, this.boss.y, this.boss.width, this.boss.height)
        }
      } else {
        ctx.fillStyle = this.boss.hitFlash > 0 ? '#ffffff' : '#4c0519'
        ctx.fillRect(this.boss.x, this.boss.y, this.boss.width, this.boss.height)
      }
      ctx.restore()
    }

    // 6. Render Anime Hero (Sprite-Based with checkerboard stripped)
    ctx.save()
    const p = this.player

    // Ground shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.45)'
    ctx.beginPath()
    ctx.ellipse(p.x + p.width / 2, this.groundY + 2, 34, 9, 0, 0, Math.PI * 2)
    ctx.fill()

    const heroSrc = this.spritesCanvas || (this.spritesImage.complete && this.spritesImage.naturalWidth > 0 ? this.spritesImage : null)
    if (heroSrc) {
      const sheetW = heroSrc.width || heroSrc.naturalWidth
      const sheetH = heroSrc.height || heroSrc.naturalHeight
      // Slightly tuned slice windows to avoid adjacent pose bleed
      const slices = [
        [0, sheetW * 0.245],
        [sheetW * 0.245, sheetW * 0.26],
        [sheetW * 0.505, sheetW * 0.235],
        [sheetW * 0.74, sheetW * 0.26]
      ]
      let frameIdx = 0
      if (p.state === 'idle') frameIdx = 0
      else if (p.state === 'run') frameIdx = 1
      else if (p.state === 'jump' || p.state === 'attack') frameIdx = 2
      else frameIdx = 3

      const [sx, sw] = slices[frameIdx]
      ctx.save()
      if (p.facing === -1) {
        ctx.translate(p.x + p.width, p.y)
        ctx.scale(-1, 1)
        ctx.drawImage(heroSrc, sx, 0, sw, sheetH, 0, 0, p.width, p.height)
      } else {
        ctx.drawImage(heroSrc, sx, 0, sw, sheetH, p.x, p.y, p.width, p.height)
      }
      ctx.restore()
    } else {
      ctx.fillStyle = '#38bdf8'
      ctx.fillRect(p.x, p.y, p.width, p.height)
    }
    ctx.restore()

    // 7. Render Projectiles (Lapse Blue) with concentric core glow
    this.projectiles.forEach((proj) => {
      ctx.save()
      const grad = ctx.createRadialGradient(proj.x, proj.y, 4, proj.x, proj.y, proj.radius)
      grad.addColorStop(0, '#ffffff')
      grad.addColorStop(0.45, proj.color)
      grad.addColorStop(1, 'rgba(56, 189, 248, 0)')
      ctx.fillStyle = grad
      ctx.beginPath()
      ctx.arc(proj.x, proj.y, proj.radius * 1.25, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    })

    // 8. Render Tapered Crescent Slash Arcs (replaces plain fillRect blocks)
    this.slashEffects.forEach((s) => {
      const alpha = s.life / s.maxLife
      const cx = s.x + s.width / 2
      const cy = s.y + s.height / 2
      ctx.save()
      ctx.translate(cx, cy)
      ctx.scale(s.facing, 1)
      ctx.globalAlpha = alpha
      ctx.strokeStyle = s.color
      ctx.lineWidth = (s.height * 0.16) * alpha + 3
      ctx.lineCap = 'round'
      ctx.shadowBlur = 18
      ctx.shadowColor = s.color
      ctx.beginPath()
      ctx.arc(-s.width * 0.12, 0, s.width * 0.42, -0.88, 0.88)
      ctx.stroke()
      ctx.strokeStyle = '#ffffff'
      ctx.lineWidth = Math.max(1.5, 4 * alpha)
      ctx.stroke()
      ctx.restore()
    })

    // 9. Render Floating Damage Numbers
    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const t = this.floatingTexts[i]
      ctx.save()
      ctx.fillStyle = t.color
      ctx.font = `800 ${Math.floor(18 * t.scale)}px "Inter", sans-serif`
      ctx.shadowBlur = 10
      ctx.shadowColor = t.color
      ctx.fillText(t.text, t.x, t.y)
      t.y -= 1.2
      t.life -= 1
      ctx.restore()
      if (t.life <= 0) this.floatingTexts.splice(i, 1)
    }

    // 10. Render Cherry Petals
    ctx.fillStyle = 'rgba(255, 182, 193, 0.75)'
    this.cherryPetals.forEach((petal) => {
      ctx.beginPath()
      ctx.arc(petal.x, petal.y, petal.size, 0, Math.PI * 2)
      ctx.fill()
    })

    ctx.restore() // End Camera translation
  }

  setVirtualMovement(x) {
    this.keys.left = x < -0.3
    this.keys.right = x > 0.3
  }

  destroy() {
    cancelAnimationFrame(this.animationId)
    window.removeEventListener('keydown', this.handleKeyDown)
    window.removeEventListener('keyup', this.handleKeyUp)
    window.removeEventListener('mousedown', this.handleMouseDown)
    window.removeEventListener('resize', this.handleResize)
  }
}
