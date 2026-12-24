import * as THREE from 'three'
import gsap from 'gsap'
import { sfx } from './soundEngine'

export class AnimeCombatEngine {
  constructor(canvas, fighter, onUpdateUI) {
    this.canvas = canvas
    this.fighter = fighter
    this.onUpdateUI = onUpdateUI

    this.scene = null
    this.camera = null
    this.renderer = null
    this.clock = new THREE.Clock()
    this.animationId = null

    // Game Stats
    this.playerHealth = 100
    this.playerMaxHealth = 100
    this.playerEnergy = 50
    this.playerMaxEnergy = 100
    this.combo = 0
    this.comboTimer = null
    this.isUltimateActive = false
    this.isCinematicPlaying = false

    // Input States
    this.keys = { w: false, a: false, s: false, d: false, space: false, shift: false }
    this.cooldowns = { Q: 0, E: 0, R: 0, F: 0 }

    // Character Entities & Physics
    this.playerGroup = null
    this.playerAuraMesh = null
    this.dummyGroup = null
    this.dummyHealth = 300
    this.dummyMaxHealth = 300
    this.particles = []

    this.velocity = new THREE.Vector3()
    this.playerPos = new THREE.Vector3(0, 0, 8)
    this.playerRotation = Math.PI
    this.isGrounded = true
    this.isDodging = false
    this.arenaRadius = 45

    this.init()
  }

  init() {
    // 1. Cinematic Scene & Cel-Shaded Anime Fog
    this.scene = new THREE.Scene()
    this.scene.background = new THREE.Color(0x02030a)
    this.scene.fog = new THREE.FogExp2(0x02030a, 0.015)

    // 2. Camera Setup
    this.camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      600
    )
    this.camera.position.set(0, 6, 16)

    // 3. Renderer with ACES Filmic Tone Mapping & High-Gloss Lighting
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      powerPreference: 'high-performance'
    })
    this.renderer.setSize(window.innerWidth, window.innerHeight)
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping
    this.renderer.toneMappingExposure = 1.35

    // 4. Build Stylized Arena, Lighting & Meshes
    this.setupLighting()
    this.setupHighFidelityArena()
    this.spawnStylizedAnimeHero()
    this.spawnHighTierEnemy()

    // 5. Controls & Listeners
    this.setupEventListeners()

    // 6. Start Loop
    this.animate()
  }

  setupLighting() {
    // Atmospheric ambient
    const ambientLight = new THREE.AmbientLight(0x1a2035, 1.2)
    this.scene.add(ambientLight)

    // Primary dramatic directional key-light
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.5)
    keyLight.position.set(30, 60, 30)
    keyLight.castShadow = true
    keyLight.shadow.mapSize.width = 2048
    keyLight.shadow.mapSize.height = 2048
    keyLight.shadow.bias = -0.0001
    const d = 45
    keyLight.shadow.camera.left = -d
    keyLight.shadow.camera.right = d
    keyLight.shadow.camera.top = d
    keyLight.shadow.camera.bottom = -d
    this.scene.add(keyLight)

    // Rim light for anime outline glow
    const rimLight = new THREE.DirectionalLight(this.fighter.themeColor, 3.0)
    rimLight.position.set(-30, 40, -40)
    this.scene.add(rimLight)

    // Dynamic point light at center of realm
    this.corePointLight = new THREE.PointLight(this.fighter.themeColor, 4, 60)
    this.corePointLight.position.set(0, 6, 0)
    this.scene.add(this.corePointLight)
  }

  setupHighFidelityArena() {
    // 1. Polished Obsidian / Cyber Reflective Arena Floor
    const floorGeo = new THREE.CylinderGeometry(this.arenaRadius, this.arenaRadius, 1.5, 96)
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x070913,
      roughness: 0.15,
      metalness: 0.85
    })
    const floor = new THREE.Mesh(floorGeo, floorMat)
    floor.position.y = -0.75
    floor.receiveShadow = true
    this.scene.add(floor)

    // 2. Concentric Neon Glyphs on Floor
    const innerRingGeo = new THREE.RingGeometry(8, 8.3, 64)
    const ringMat = new THREE.MeshBasicMaterial({
      color: this.fighter.themeColor,
      side: THREE.DoubleSide
    })
    const innerRing = new THREE.Mesh(innerRingGeo, ringMat)
    innerRing.rotation.x = Math.PI / 2
    innerRing.position.y = 0.03
    this.scene.add(innerRing)

    const midRingGeo = new THREE.RingGeometry(22, 22.4, 80)
    const midRing = new THREE.Mesh(midRingGeo, ringMat)
    midRing.rotation.x = Math.PI / 2
    midRing.position.y = 0.03
    this.scene.add(midRing)

    // Outer Perimeter Barrier Ring
    const boundaryGeo = new THREE.TorusGeometry(this.arenaRadius, 0.6, 24, 120)
    const boundaryMat = new THREE.MeshStandardMaterial({
      color: this.fighter.themeColor,
      emissive: this.fighter.themeColor,
      emissiveIntensity: 0.8,
      roughness: 0.2
    })
    this.boundaryRing = new THREE.Mesh(boundaryGeo, boundaryMat)
    this.boundaryRing.rotation.x = Math.PI / 2
    this.boundaryRing.position.y = 0.2
    this.scene.add(this.boundaryRing)

    // 3. Floating Cursed Monolith Pillars with Glowing Runes
    for (let i = 0; i < 10; i++) {
      const angle = (i / 10) * Math.PI * 2
      const x = Math.cos(angle) * (this.arenaRadius - 5)
      const z = Math.sin(angle) * (this.arenaRadius - 5)

      // Hexagonal Obelisk
      const pillarGeo = new THREE.CylinderGeometry(1.6, 2.2, 16, 6)
      const pillarMat = new THREE.MeshStandardMaterial({
        color: 0x0e111d,
        roughness: 0.25,
        metalness: 0.8
      })
      const pillar = new THREE.Mesh(pillarGeo, pillarMat)
      pillar.position.set(x, 8, z)
      pillar.castShadow = true
      pillar.receiveShadow = true
      this.scene.add(pillar)

      // Floating Rune Shards orbiting each monolith
      const shardGeo = new THREE.OctahedronGeometry(0.7)
      const shardMat = new THREE.MeshStandardMaterial({
        color: this.fighter.themeColor,
        emissive: this.fighter.themeColor,
        emissiveIntensity: 1.2
      })
      const shard = new THREE.Mesh(shardGeo, shardMat)
      shard.position.set(x * 0.92, 17 + Math.sin(i) * 2, z * 0.92)
      this.scene.add(shard)
    }

    // 4. Volumetric Sky & Starfield
    const skyGeo = new THREE.SphereGeometry(220, 32, 32)
    const skyMat = new THREE.MeshBasicMaterial({
      color: 0x010207,
      side: THREE.BackSide
    })
    this.skyDome = new THREE.Mesh(skyGeo, skyMat)
    this.scene.add(this.skyDome)

    // Ambient floating cursed embers
    const emberCount = 900
    const emberGeo = new THREE.BufferGeometry()
    const emberPos = new Float32Array(emberCount * 3)
    for (let i = 0; i < emberCount * 3; i += 3) {
      emberPos[i] = (Math.random() - 0.5) * 120
      emberPos[i + 1] = Math.random() * 50
      emberPos[i + 2] = (Math.random() - 0.5) * 120
    }
    emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPos, 3))
    const emberMat = new THREE.PointsMaterial({
      size: 0.7,
      color: this.fighter.themeColor,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending
    })
    this.embers = new THREE.Points(emberGeo, emberMat)
    this.scene.add(this.embers)
  }

  spawnStylizedAnimeHero() {
    this.playerGroup = new THREE.Group()

    // 1. Armored Coat / Torso
    const coatGeo = new THREE.CylinderGeometry(0.55, 0.42, 1.4, 24)
    const coatMat = new THREE.MeshStandardMaterial({
      color: this.fighter.avatarModel.bodyColor,
      roughness: 0.35,
      metalness: 0.6
    })
    const coat = new THREE.Mesh(coatGeo, coatMat)
    coat.position.y = 1.5
    coat.castShadow = true
    this.playerGroup.add(coat)

    // Inner glowing core emblem
    const emblemGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.05, 16)
    const emblemMat = new THREE.MeshBasicMaterial({ color: this.fighter.avatarModel.auraColor })
    const emblem = new THREE.Mesh(emblemGeo, emblemMat)
    emblem.position.set(0, 1.7, 0.5)
    emblem.rotation.x = Math.PI / 2
    this.playerGroup.add(emblem)

    // 2. Anime Spiky Hair / Headpiece
    const headGeo = new THREE.SphereGeometry(0.38, 24, 24)
    const headMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3 })
    const head = new THREE.Mesh(headGeo, headMat)
    head.position.y = 2.45
    head.castShadow = true
    this.playerGroup.add(head)

    // Glowing Anime Eyes / Blindfold Visor
    const visorGeo = new THREE.BoxGeometry(0.48, 0.14, 0.36)
    const visorMat = new THREE.MeshStandardMaterial({
      color: this.fighter.avatarModel.eyeColor,
      emissive: this.fighter.avatarModel.eyeColor,
      emissiveIntensity: 1.5
    })
    const visor = new THREE.Mesh(visorGeo, visorMat)
    visor.position.set(0, 2.45, 0.22)
    this.playerGroup.add(visor)

    // 3. Dynamic Flowing Cape / Scarf Tail
    const scarfGeo = new THREE.BoxGeometry(0.9, 2.0, 0.12)
    const scarfMat = new THREE.MeshStandardMaterial({
      color: this.fighter.avatarModel.scarfColor,
      roughness: 0.5
    })
    this.playerScarf = new THREE.Mesh(scarfGeo, scarfMat)
    this.playerScarf.position.set(0, 1.4, -0.45)
    this.playerScarf.rotation.x = 0.25
    this.playerScarf.castShadow = true
    this.playerGroup.add(this.playerScarf)

    // 4. Arms & Energy Blade
    const armMat = new THREE.MeshStandardMaterial({
      color: this.fighter.avatarModel.bodyColor,
      metalness: 0.5
    })
    const armGeo = new THREE.CylinderGeometry(0.14, 0.12, 1.0, 16)

    this.leftArm = new THREE.Mesh(armGeo, armMat)
    this.leftArm.position.set(-0.72, 1.5, 0)
    this.playerGroup.add(this.leftArm)

    this.rightArm = new THREE.Mesh(armGeo, armMat)
    this.rightArm.position.set(0.72, 1.5, 0)
    this.playerGroup.add(this.rightArm)

    // Energy Katana / Aura Gauntlet on right hand
    const bladeGeo = new THREE.BoxGeometry(0.08, 2.2, 0.16)
    const bladeMat = new THREE.MeshStandardMaterial({
      color: this.fighter.avatarModel.auraColor,
      emissive: this.fighter.avatarModel.auraColor,
      emissiveIntensity: 1.8
    })
    this.katana = new THREE.Mesh(bladeGeo, bladeMat)
    this.katana.position.set(0, -0.8, 0.6)
    this.katana.rotation.x = Math.PI / 3
    this.rightArm.add(this.katana)

    // 5. Orbiting Cursed Energy Halo
    const haloGeo = new THREE.TorusGeometry(1.2, 0.06, 16, 48)
    const haloMat = new THREE.MeshBasicMaterial({
      color: this.fighter.avatarModel.auraColor,
      transparent: true,
      opacity: 0.75
    })
    this.playerAuraMesh = new THREE.Mesh(haloGeo, haloMat)
    this.playerAuraMesh.rotation.x = Math.PI / 2
    this.playerAuraMesh.position.y = 0.25
    this.playerGroup.add(this.playerAuraMesh)

    this.playerGroup.position.set(0, 0, 8)
    this.playerPos.copy(this.playerGroup.position)
    this.scene.add(this.playerGroup)
  }

  spawnHighTierEnemy() {
    this.dummyGroup = new THREE.Group()

    // Cursed Shadow Adversary (Sorcerer Goliath)
    const torsoGeo = new THREE.CylinderGeometry(0.9, 0.65, 2.8, 24)
    const torsoMat = new THREE.MeshStandardMaterial({
      color: 0x160814,
      roughness: 0.3,
      metalness: 0.7
    })
    const torso = new THREE.Mesh(torsoGeo, torsoMat)
    torso.position.y = 1.8
    torso.castShadow = true
    this.dummyGroup.add(torso)

    // Glowing Cursed Heart Core
    const heartGeo = new THREE.SphereGeometry(0.4, 24, 24)
    const heartMat = new THREE.MeshStandardMaterial({
      color: 0xff0044,
      emissive: 0xff0044,
      emissiveIntensity: 2.0
    })
    this.dummyCore = new THREE.Mesh(heartGeo, heartMat)
    this.dummyCore.position.set(0, 2.4, 0.6)
    this.dummyGroup.add(this.dummyCore)

    // Floating Hexagonal Ring around Boss
    const bossRingGeo = new THREE.TorusGeometry(1.6, 0.08, 12, 6)
    const bossRingMat = new THREE.MeshBasicMaterial({ color: 0xff0055, wireframe: true })
    const bossRing = new THREE.Mesh(bossRingGeo, bossRingMat)
    bossRing.rotation.x = Math.PI / 2
    bossRing.position.y = 0.2
    this.dummyGroup.add(bossRing)

    this.dummyGroup.position.set(0, 0, -10)
    this.scene.add(this.dummyGroup)
  }

  setupEventListeners() {
    this.onKeyDown = (e) => {
      const k = e.key.toLowerCase()
      if (k === 'w' || k === 'arrowup') this.keys.w = true
      if (k === 'a' || k === 'arrowleft') this.keys.a = true
      if (k === 's' || k === 'arrowdown') this.keys.s = true
      if (k === 'd' || k === 'arrowright') this.keys.d = true
      if (k === ' ') this.handleJump()
      if (k === 'shift') this.handleDodge()
      if (k === 'q') this.triggerAbility(0)
      if (k === 'e') this.triggerAbility(1)
      if (k === 'r') this.triggerAbility(2)
      if (k === 'f') this.triggerUltimate()
    }

    this.onKeyUp = (e) => {
      const k = e.key.toLowerCase()
      if (k === 'w' || k === 'arrowup') this.keys.w = false
      if (k === 'a' || k === 'arrowleft') this.keys.a = false
      if (k === 's' || k === 'arrowdown') this.keys.s = false
      if (k === 'd' || k === 'arrowright') this.keys.d = false
    }

    this.onMouseDown = (e) => {
      if (e.button === 0 && !this.isCinematicPlaying) {
        this.triggerBasicAttack()
      }
    }

    this.onResize = () => {
      if (!this.canvas) return
      this.camera.aspect = window.innerWidth / window.innerHeight
      this.camera.updateProjectionMatrix()
      this.renderer.setSize(window.innerWidth, window.innerHeight)
    }

    window.addEventListener('keydown', this.onKeyDown)
    window.addEventListener('keyup', this.onKeyUp)
    window.addEventListener('mousedown', this.onMouseDown)
    window.addEventListener('resize', this.onResize)
  }

  // --- Combat Actions ---
  handleJump() {
    if (this.isGrounded && !this.isCinematicPlaying) {
      this.velocity.y = 11.5
      this.isGrounded = false
      sfx.playSlash()
      this.spawnGroundRingEffect()
    }
  }

  handleDodge() {
    if (this.isDodging || this.isCinematicPlaying) return
    this.isDodging = true
    sfx.playSlash()

    const forward = new THREE.Vector3(
      Math.sin(this.playerRotation),
      0,
      Math.cos(this.playerRotation)
    ).normalize()

    this.playerPos.add(forward.multiplyScalar(7))
    this.spawnGhostTrail()

    setTimeout(() => {
      this.isDodging = false
    }, 300)
  }

  triggerBasicAttack() {
    if (this.isCinematicPlaying) return
    sfx.playSlash()

    this.gainEnergy(this.fighter.basicAttack.energy)
    this.incrementCombo()

    // Smooth Katana Slash Swing
    gsap.to(this.rightArm.rotation, {
      x: -Math.PI / 1.4,
      y: Math.PI / 3,
      duration: 0.12,
      yoyo: true,
      repeat: 1
    })

    // Unleash Crescent Sonic Slash Wave
    const slashGeo = new THREE.TorusGeometry(2.0, 0.15, 12, 32, Math.PI / 1.6)
    const slashMat = new THREE.MeshBasicMaterial({
      color: this.fighter.themeColor,
      side: THREE.DoubleSide
    })
    const slashMesh = new THREE.Mesh(slashGeo, slashMat)
    slashMesh.position.copy(this.playerPos)
    slashMesh.position.y += 1.6
    slashMesh.rotation.y = this.playerRotation - Math.PI / 4
    this.scene.add(slashMesh)

    gsap.to(slashMesh.position, {
      x: slashMesh.position.x + Math.sin(this.playerRotation) * 7,
      z: slashMesh.position.z + Math.cos(this.playerRotation) * 7,
      duration: 0.3,
      ease: 'power2.out',
      onComplete: () => this.scene.remove(slashMesh)
    })

    // Hit Detection
    const distToDummy = this.playerPos.distanceTo(this.dummyGroup.position)
    if (distToDummy < 9) {
      this.hitDummy(this.fighter.basicAttack.damage, this.fighter.basicAttack.name)
    }
  }

  triggerAbility(idx) {
    const ability = this.fighter.abilities[idx]
    if (!ability || this.isCinematicPlaying) return

    const now = performance.now()
    if (this.cooldowns[ability.key] && now < this.cooldowns[ability.key]) return
    this.cooldowns[ability.key] = now + ability.cd * 1000

    sfx.playBlast()
    this.gainEnergy(ability.energy)
    this.incrementCombo()

    if (ability.key === 'Q') {
      this.spawnAbilityVortex(ability)
    } else if (ability.key === 'E') {
      this.spawnEnergyProjectile(ability)
    } else if (ability.key === 'R') {
      this.spawnHighImpactStrike(ability)
    }

    this.updateHUD()
  }

  spawnAbilityVortex(ability) {
    const vortexGeo = new THREE.SphereGeometry(2.2, 24, 24)
    const vortexMat = new THREE.MeshStandardMaterial({
      color: ability.color,
      emissive: ability.color,
      emissiveIntensity: 1.5,
      wireframe: true
    })
    const vortex = new THREE.Mesh(vortexGeo, vortexMat)
    vortex.position.copy(this.playerPos)
    vortex.position.y += 1.8
    this.scene.add(vortex)

    gsap.to(vortex.scale, {
      x: 4.5,
      y: 4.5,
      z: 4.5,
      duration: 0.65,
      ease: 'power3.out',
      onUpdate: () => {
        vortex.rotation.y += 0.25
      },
      onComplete: () => {
        this.scene.remove(vortex)
        this.hitDummy(ability.damage, ability.name)
      }
    })
  }

  spawnEnergyProjectile(ability) {
    const orbGeo = new THREE.SphereGeometry(1.0, 24, 24)
    const orbMat = new THREE.MeshStandardMaterial({
      color: ability.color,
      emissive: ability.color,
      emissiveIntensity: 2.0
    })
    const orb = new THREE.Mesh(orbGeo, orbMat)
    orb.position.copy(this.playerPos)
    orb.position.y += 1.8
    this.scene.add(orb)

    const targetPos = this.dummyGroup.position.clone().add(new THREE.Vector3(0, 1.8, 0))

    gsap.to(orb.position, {
      x: targetPos.x,
      y: targetPos.y,
      z: targetPos.z,
      duration: 0.35,
      ease: 'power2.in',
      onComplete: () => {
        this.scene.remove(orb)
        this.spawnExplosion(targetPos, ability.color)
        this.hitDummy(ability.damage, ability.name)
      }
    })
  }

  spawnHighImpactStrike(ability) {
    this.isCinematicPlaying = true
    const origCamPos = this.camera.position.clone()

    gsap.to(this.camera.position, {
      x: this.playerPos.x + 2.5,
      y: this.playerPos.y + 2.2,
      z: this.playerPos.z + 4,
      duration: 0.22,
      onComplete: () => {
        sfx.playBlast()
        this.spawnExplosion(this.dummyGroup.position, ability.color)
        this.hitDummy(ability.damage, ability.name)

        gsap.to(this.camera.position, {
          x: origCamPos.x,
          y: origCamPos.y,
          z: origCamPos.z,
          duration: 0.35,
          delay: 0.15,
          onComplete: () => {
            this.isCinematicPlaying = false
          }
        })
      }
    })
  }

  triggerUltimate() {
    if (this.playerEnergy < 100 || this.isUltimateActive || this.isCinematicPlaying) return

    this.isUltimateActive = true
    this.isCinematicPlaying = true
    this.playerEnergy = 0
    sfx.playDomainExpansion()

    // 1. Cinematic Camera Dive to Hero
    gsap.to(this.camera.position, {
      x: this.playerPos.x + Math.sin(this.playerRotation) * 4,
      y: this.playerPos.y + 2.8,
      z: this.playerPos.z + Math.cos(this.playerRotation) * 4,
      duration: 0.7,
      ease: 'power3.inOut',
      onUpdate: () => {
        this.camera.lookAt(this.playerPos.x, this.playerPos.y + 2.0, this.playerPos.z)
      }
    })

    // 2. Avatar Ascends
    gsap.to(this.playerGroup.position, {
      y: 4.5,
      duration: 0.9,
      ease: 'back.out(2)'
    })

    // 3. Domain Reality Warp Sphere
    const sphereGeo = new THREE.SphereGeometry(1, 32, 32)
    const sphereMat = new THREE.MeshStandardMaterial({
      color: this.fighter.themeColor,
      emissive: this.fighter.themeColor,
      emissiveIntensity: 1.5,
      wireframe: true,
      transparent: true,
      opacity: 0.95
    })
    const domainSphere = new THREE.Mesh(sphereGeo, sphereMat)
    domainSphere.position.copy(this.playerPos)
    this.scene.add(domainSphere)

    gsap.to(domainSphere.scale, {
      x: this.arenaRadius * 1.6,
      y: this.arenaRadius * 1.6,
      z: this.arenaRadius * 1.6,
      duration: 1.4,
      delay: 0.6,
      ease: 'expo.out',
      onComplete: () => {
        this.skyDome.material.color.set(this.fighter.themeColor)
        this.corePointLight.intensity = 10
        this.hitDummy(this.fighter.ultimate.damage, this.fighter.ultimate.name)
      }
    })

    // 4. Return control
    setTimeout(() => {
      gsap.to(this.playerGroup.position, {
        y: 0,
        duration: 0.6,
        ease: 'bounce.out'
      })

      gsap.to(this.skyDome.material.color, {
        r: 0.01,
        g: 0.02,
        b: 0.04,
        duration: 1.8
      })

      this.scene.remove(domainSphere)
      this.isCinematicPlaying = false
      this.isUltimateActive = false
      this.updateHUD()
    }, 4800)
  }

  hitDummy(damage, attackName) {
    this.dummyHealth = Math.max(0, this.dummyHealth - damage)
    sfx.playBlast()

    gsap.to(this.dummyGroup.position, {
      x: (Math.random() - 0.5) * 1.8,
      z: -10 + (Math.random() - 0.5) * 1.8,
      duration: 0.07,
      yoyo: true,
      repeat: 3,
      onComplete: () => {
        this.dummyGroup.position.set(0, 0, -10)
      }
    })

    this.dummyCore.material.emissive.set(0xffffff)
    setTimeout(() => {
      this.dummyCore.material.emissive.set(0xff0044)
    }, 130)

    if (this.dummyHealth <= 0) {
      this.spawnExplosion(this.dummyGroup.position, 0xff0055)
      setTimeout(() => {
        this.dummyHealth = this.dummyMaxHealth
        this.updateHUD()
      }, 1200)
    }

    this.updateHUD(attackName)
  }

  spawnExplosion(pos, color) {
    const pCount = 40
    const geo = new THREE.BufferGeometry()
    const positions = new Float32Array(pCount * 3)
    const vels = []

    for (let i = 0; i < pCount; i++) {
      positions[i * 3] = pos.x
      positions[i * 3 + 1] = pos.y + 1.5
      positions[i * 3 + 2] = pos.z

      vels.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 14,
          Math.random() * 10 + 2,
          (Math.random() - 0.5) * 14
        )
      )
    }

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const mat = new THREE.PointsMaterial({
      color: color,
      size: 0.8,
      transparent: true,
      opacity: 1,
      blending: THREE.AdditiveBlending
    })

    const pSystem = new THREE.Points(geo, mat)
    this.scene.add(pSystem)

    const updateExplosion = () => {
      const posAttr = pSystem.geometry.attributes.position
      for (let i = 0; i < pCount; i++) {
        posAttr.array[i * 3] += vels[i].x * 0.02
        posAttr.array[i * 3 + 1] += vels[i].y * 0.02 - 0.09
        posAttr.array[i * 3 + 2] += vels[i].z * 0.02
      }
      posAttr.needsUpdate = true
      mat.opacity -= 0.025

      if (mat.opacity <= 0) {
        this.scene.remove(pSystem)
      } else {
        requestAnimationFrame(updateExplosion)
      }
    }
    updateExplosion()
  }

  spawnGhostTrail() {
    const ghost = this.playerGroup.clone()
    ghost.traverse((child) => {
      if (child.isMesh) {
        child.material = new THREE.MeshBasicMaterial({
          color: this.fighter.themeColor,
          transparent: true,
          opacity: 0.5
        })
      }
    })
    this.scene.add(ghost)
    gsap.to(ghost.scale, {
      x: 1.25,
      y: 1.25,
      z: 1.25,
      duration: 0.35,
      onComplete: () => this.scene.remove(ghost)
    })
  }

  spawnGroundRingEffect() {
    const ringGeo = new THREE.RingGeometry(0.6, 2.2, 32)
    const ringMat = new THREE.MeshBasicMaterial({
      color: this.fighter.themeColor,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.85
    })
    const ring = new THREE.Mesh(ringGeo, ringMat)
    ring.rotation.x = Math.PI / 2
    ring.position.copy(this.playerPos)
    ring.position.y = 0.06
    this.scene.add(ring)

    gsap.to(ring.scale, {
      x: 3.5,
      y: 3.5,
      z: 3.5,
      duration: 0.45,
      ease: 'power2.out',
      onComplete: () => this.scene.remove(ring)
    })
  }

  gainEnergy(amount) {
    this.playerEnergy = Math.min(this.playerMaxEnergy, this.playerEnergy + amount)
    this.updateHUD()
  }

  incrementCombo() {
    this.combo += 1
    clearTimeout(this.comboTimer)
    this.comboTimer = setTimeout(() => {
      this.combo = 0
      this.updateHUD()
    }, 2500)
    this.updateHUD()
  }

  updateHUD(lastAttackName = '') {
    if (this.onUpdateUI) {
      this.onUpdateUI({
        playerHealth: this.playerHealth,
        playerMaxHealth: this.playerMaxHealth,
        playerEnergy: this.playerEnergy,
        playerMaxEnergy: this.playerMaxEnergy,
        dummyHealth: this.dummyHealth,
        dummyMaxHealth: this.dummyMaxHealth,
        combo: this.combo,
        isDomainReady: this.playerEnergy >= 100,
        isUltimateActive: this.isUltimateActive,
        lastAttackName
      })
    }
  }

  // --- Main Tick ---
  animate() {
    this.animationId = requestAnimationFrame(() => this.animate())
    const delta = this.clock.getDelta()

    // 1. Locomotion
    if (!this.isCinematicPlaying) {
      const moveSpeed = 18 * delta
      let moveX = 0
      let moveZ = 0

      if (this.keys.w) moveZ -= 1
      if (this.keys.s) moveZ += 1
      if (this.keys.a) moveX -= 1
      if (this.keys.d) moveX += 1

      if (moveX !== 0 || moveZ !== 0) {
        const moveVector = new THREE.Vector3(moveX, 0, moveZ).normalize().multiplyScalar(moveSpeed)
        this.playerPos.add(moveVector)

        const targetAngle = Math.atan2(moveX, moveZ)
        this.playerRotation = targetAngle
        this.playerGroup.rotation.y = targetAngle

        this.playerScarf.rotation.x = 0.55 + Math.sin(performance.now() * 0.018) * 0.35
      } else {
        this.playerScarf.rotation.x = 0.25
      }

      // Gravity
      if (!this.isGrounded) {
        this.playerPos.y += this.velocity.y * delta
        this.velocity.y -= 24 * delta

        if (this.playerPos.y <= 0) {
          this.playerPos.y = 0
          this.velocity.y = 0
          this.isGrounded = true
        }
      }

      // Constrain inside Arena bounds
      const distFromCenter = Math.sqrt(this.playerPos.x ** 2 + this.playerPos.z ** 2)
      if (distFromCenter > this.arenaRadius - 3) {
        const angle = Math.atan2(this.playerPos.z, this.playerPos.x)
        this.playerPos.x = Math.cos(angle) * (this.arenaRadius - 3)
        this.playerPos.z = Math.sin(angle) * (this.arenaRadius - 3)
      }

      this.playerGroup.position.copy(this.playerPos)
    }

    // 2. Smooth Third-Person Camera
    if (!this.isCinematicPlaying) {
      const cameraOffset = new THREE.Vector3(0, 5.0, 11.0)
      const targetCamPos = this.playerPos.clone().add(cameraOffset)
      this.camera.position.lerp(targetCamPos, 0.14)
      this.camera.lookAt(this.playerPos.x, this.playerPos.y + 1.8, this.playerPos.z)
    }

    // 3. Ambient Animations
    if (this.embers) {
      this.embers.rotation.y += 0.001
    }
    if (this.playerAuraMesh) {
      this.playerAuraMesh.rotation.z += 0.04
    }
    if (this.boundaryRing) {
      this.boundaryRing.rotation.z += 0.006
    }

    // 4. Render
    this.renderer.render(this.scene, this.camera)
  }

  setVirtualMovement(x, z) {
    this.keys.a = x < -0.3
    this.keys.d = x > 0.3
    this.keys.w = z < -0.3
    this.keys.s = z > 0.3
  }

  destroy() {
    cancelAnimationFrame(this.animationId)
    window.removeEventListener('keydown', this.onKeyDown)
    window.removeEventListener('keyup', this.onKeyUp)
    window.removeEventListener('mousedown', this.onMouseDown)
    window.removeEventListener('resize', this.onResize)

    if (this.renderer) {
      this.renderer.dispose()
    }
  }
}
