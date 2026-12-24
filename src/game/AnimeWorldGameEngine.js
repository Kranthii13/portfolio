import { sfx } from './soundEngine'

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

    // Player State
    this.player = {
      x: 300,
      y: 680,
      vx: 0,
      vy: 0,
      width: 90,
      height: 130,
      facing: 1, // 1: right, -1: left
      isGrounded: true,
      isDashing: false,
      dashCooldown: 0,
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
      x: 1750,
      y: 620,
      vx: 0,
      vy: 0,
      width: 160,
      height: 200,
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
      { x: 750, y: 680, width: 70, height: 110, health: 100, maxHealth: 100, hitFlash: 0, name: 'Cursed Straw Dummy' },
      { x: 1200, y: 680, width: 70, height: 110, health: 100, maxHealth: 100, hitFlash: 0, name: 'Spirit Shrine Guardian' }
    ]

    // Collectible Energy Runes scattered in the world
    this.collectibles = [
      { x: 550, y: 650, radius: 16, collected: false, color: '#00e5ff', label: 'Cursed Orb' },
      { x: 950, y: 560, radius: 16, collected: false, color: '#a855f7', label: 'Shadow Shard' },
      { x: 1450, y: 620, radius: 16, collected: false, color: '#ffbd2e', label: 'Nika Sun Rune' },
      { x: 2100, y: 650, radius: 20, collected: false, color: '#ff2d55', label: 'Domain Core' }
    ]

    // Active Combat Hitboxes & Visual Attack Slashes
    this.projectiles = []
    this.slashEffects = []
    this.floatingTexts = []
    this.impactParticles = []
    this.cherryPetals = []

    // Controls
    this.keys = { left: false, right: false, up: false, down: false, space: false, shift: false }

    // Load Game Textures
    this.bgImage = new Image()
    this.bgImage.src = '/assets/anime/anime_city_shrine_1790664093818.jpg'

    this.spritesImage = new Image()
    this.spritesImage.src = '/assets/anime/anime_cel_hero_sprites_1790664178077.jpg'

    this.bossImage = new Image()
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
      if (e.button === 0) {
        this.basicAttack()
      }
    }

    this.handleResize = () => {
      this.canvas.width = window.innerWidth
      this.canvas.height = window.innerHeight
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
    if (this.player.state === 'ultimate') return
    this.player.state = 'skill_q'
    sfx.playBlast()
    this.gainEnergy(20)
    this.incrementCombo()

    this.projectiles.push({
      x: this.player.x + (this.player.facing === 1 ? 80 : -80),
      y: this.player.y + 40,
      vx: this.player.facing * 14,
      radius: 35,
      life: 50,
      damage: 40,
      color: '#0071e3',
      name: 'Lapse: Blue Vortex'
    })

    setTimeout(() => {
      if (this.player.state === 'skill_q') this.player.state = 'idle'
    }, 350)
  }

  // Skill E: Reversal Red Shockwave
  castSkillE() {
    if (this.player.state === 'ultimate') return
    this.player.state = 'skill_e'
    sfx.playBlast()
    this.gainEnergy(25)
    this.incrementCombo()

    this.slashEffects.push({
      x: this.player.facing === 1 ? this.player.x + 50 : this.player.x - 180,
      y: this.player.y - 20,
      width: 220,
      height: 150,
      facing: this.player.facing,
      life: 20,
      maxLife: 20,
      color: '#ef4444',
      damage: 55,
      name: 'Reversal: Red Burst'
    })

    setTimeout(() => {
      if (this.player.state === 'skill_e') this.player.state = 'idle'
    }, 400)
  }

  // Skill R: Black Flash Spatial Distortion
  castSkillR() {
    if (this.player.state === 'ultimate') return
    this.player.state = 'skill_r'
    sfx.playBlast()
    this.gainEnergy(30)
    this.incrementCombo()

    // Teleport dash forward & impact
    this.player.x += this.player.facing * 180
    this.slashEffects.push({
      x: this.player.x - 60,
      y: this.player.y - 30,
      width: 200,
      height: 160,
      facing: this.player.facing,
      life: 22,
      maxLife: 22,
      color: '#a855f7',
      damage: 80,
      name: 'BLACK FLASH (黒閃)'
    })

    setTimeout(() => {
      if (this.player.state === 'skill_r') this.player.state = 'idle'
    }, 450)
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
        this.player.vx *= 0.75
        if (this.player.isGrounded && this.player.state === 'run') this.player.state = 'idle'
      }

      // Gravity
      this.player.y += this.player.vy
      this.player.x += this.player.vx

      const groundY = 680
      if (this.player.y < groundY) {
        this.player.vy += 0.85 // Gravity pull
        this.player.isGrounded = false
      } else {
        this.player.y = groundY
        this.player.vy = 0
        this.player.isGrounded = true
      }

      // Constrain inside world bounds
      this.player.x = Math.max(50, Math.min(this.worldWidth - 120, this.player.x))
    }

    if (this.player.dashCooldown > 0) this.player.dashCooldown -= 1

    // Combo decay
    if (this.player.comboTimer > 0) {
      this.player.comboTimer -= 1
      if (this.player.comboTimer <= 0) {
        this.player.combo = 0
        this.updateHUD()
      }
    }

    // 2. Camera follows player smoothly
    const targetCamX = this.player.x - this.canvas.width * 0.4
    this.camera.x += (targetCamX - this.camera.x) * 0.1
    this.camera.x = Math.max(0, Math.min(this.worldWidth - this.canvas.width, this.camera.x))

    // 3. Boss AI
    if (this.boss.health > 0) {
      const distToPlayer = this.player.x - this.boss.x
      this.boss.facing = distToPlayer > 0 ? 1 : -1

      // Move toward player if in range
      if (Math.abs(distToPlayer) > 140 && Math.abs(distToPlayer) < 800) {
        this.boss.x += this.boss.facing * 2.2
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
            color: '#ef4444',
            scale: 1.3,
            life: 40
          })
          this.updateHUD()
        }
      }
      if (this.boss.attackCooldown > 0) this.boss.attackCooldown -= 1
      if (this.boss.hitFlash > 0) this.boss.hitFlash -= 1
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

    // 1. Parallax Anime World Shrine Background
    if (this.bgImage.complete && this.bgImage.naturalWidth > 0) {
      ctx.drawImage(this.bgImage, 0, 0, this.worldWidth, this.worldHeight)
    } else {
      ctx.fillStyle = '#060814'
      ctx.fillRect(0, 0, this.worldWidth, this.worldHeight)
    }

    // 2. Render Ground & Neon Gateways
    ctx.fillStyle = 'rgba(0, 229, 255, 0.15)'
    ctx.fillRect(0, 810, this.worldWidth, 190)

    // 3. Render Collectible Runes
    this.collectibles.forEach((c) => {
      if (!c.collected) {
        ctx.save()
        ctx.beginPath()
        ctx.arc(c.x, c.y, c.radius, 0, Math.PI * 2)
        ctx.fillStyle = c.color
        ctx.shadowBlur = 20
        ctx.shadowColor = c.color
        ctx.fill()
        ctx.restore()
      }
    })

    // 4. Render Training Dummies
    this.dummies.forEach((d) => {
      ctx.save()
      ctx.fillStyle = d.hitFlash > 0 ? '#ffffff' : '#4a2c11'
      ctx.fillRect(d.x, d.y, d.width, d.height)
      // Name & HP Bar
      ctx.fillStyle = '#ffffff'
      ctx.font = 'bold 12px sans-serif'
      ctx.fillText(d.name, d.x - 10, d.y - 15)
      ctx.fillStyle = '#ef4444'
      ctx.fillRect(d.x, d.y - 10, d.width * (d.health / d.maxHealth), 6)
      ctx.restore()
      if (d.hitFlash > 0) d.hitFlash -= 1
    })

    // 5. Render Boss (Shadow Cursed Goliath)
    if (this.boss.health > 0) {
      ctx.save()
      if (this.bossImage.complete && this.bossImage.naturalWidth > 0) {
        if (this.boss.hitFlash > 0) {
          ctx.filter = 'brightness(2.5)'
        }
        if (this.boss.facing === 1) {
          ctx.translate(this.boss.x + this.boss.width, this.boss.y)
          ctx.scale(-1, 1)
          ctx.drawImage(this.bossImage, 0, 0, this.boss.width, this.boss.height)
        } else {
          ctx.drawImage(this.bossImage, this.boss.x, this.boss.y, this.boss.width, this.boss.height)
        }
      } else {
        ctx.fillStyle = this.boss.hitFlash > 0 ? '#ffffff' : '#2d0000'
        ctx.fillRect(this.boss.x, this.boss.y, this.boss.width, this.boss.height)
      }
      ctx.restore()
    }

    // 6. Render Anime Hero (Sprite-Based)
    ctx.save()
    const p = this.player

    // Aura Glow around player
    ctx.shadowBlur = 25
    ctx.shadowColor = '#00e5ff'

    if (this.spritesImage.complete && this.spritesImage.naturalWidth > 0) {
      // Crop corresponding action pose from sprite sheet
      let sx = 0
      const sy = 0
      const sw = this.spritesImage.naturalWidth / 4
      const sh = this.spritesImage.naturalHeight

      if (p.state === 'idle') sx = 0
      else if (p.state === 'run') sx = sw * 1
      else if (p.state === 'jump' || p.state === 'attack') sx = sw * 2
      else sx = sw * 3 // skill / ultimate pose

      ctx.save()
      if (p.facing === -1) {
        ctx.translate(p.x + p.width, p.y)
        ctx.scale(-1, 1)
        ctx.drawImage(this.spritesImage, sx, sy, sw, sh, 0, 0, p.width, p.height)
      } else {
        ctx.drawImage(this.spritesImage, sx, sy, sw, sh, p.x, p.y, p.width, p.height)
      }
      ctx.restore()
    } else {
      ctx.fillStyle = '#00e5ff'
      ctx.fillRect(p.x, p.y, p.width, p.height)
    }
    ctx.restore()

    // 7. Render Projectiles (Lapse Blue)
    this.projectiles.forEach((proj) => {
      ctx.save()
      ctx.beginPath()
      ctx.arc(proj.x, proj.y, proj.radius, 0, Math.PI * 2)
      ctx.fillStyle = proj.color
      ctx.shadowBlur = 30
      ctx.shadowColor = proj.color
      ctx.fill()
      ctx.restore()
    })

    // 8. Render Slash Effects (Katana wave / Reversal Red / Black Flash)
    this.slashEffects.forEach((s) => {
      ctx.save()
      ctx.fillStyle = s.color
      ctx.shadowBlur = 25
      ctx.shadowColor = s.color
      ctx.globalAlpha = s.life / s.maxLife
      ctx.fillRect(s.x, s.y, s.width, s.height)
      ctx.restore()
    })

    // 9. Render Floating Damage Numbers
    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const t = this.floatingTexts[i]
      ctx.save()
      ctx.fillStyle = t.color
      ctx.font = `900 ${Math.floor(18 * t.scale)}px sans-serif`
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
