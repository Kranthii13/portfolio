/**
 * AnimeFighterRenderer — draws themed universe stages + articulated, animated,
 * cel-shaded 2D anime characters with distinct silhouettes, outfits, weapons,
 * hair, transformations (including Luffy Base / Gear 2 / 3 / 4 / 5), and live poses.
 */

export function drawUniverseStage(ctx, w, h, groundY, universeId, t, accent) {
  // Sky gradient per universe
  const sky = ctx.createLinearGradient(0, 0, 0, groundY)
  if (universeId === 'one-piece') {
    sky.addColorStop(0, '#0c2340')
    sky.addColorStop(0.55, '#1d4e89')
    sky.addColorStop(1, '#38bdf8')
  } else if (universeId === 'jjk') {
    sky.addColorStop(0, '#050814')
    sky.addColorStop(0.6, '#111b3a')
    sky.addColorStop(1, '#1e293b')
  } else if (universeId === 'naruto') {
    sky.addColorStop(0, '#1f1224')
    sky.addColorStop(0.55, '#7c2d12')
    sky.addColorStop(1, '#fb923c')
  } else {
    sky.addColorStop(0, '#05030d')
    sky.addColorStop(0.6, '#1b0f38')
    sky.addColorStop(1, '#3b1d68')
  }
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, w, h)

  // Moon / Sun / Rift
  ctx.save()
  if (universeId === 'one-piece') {
    // Bright sun + drifting clouds + ocean horizon
    ctx.fillStyle = 'rgba(254, 240, 138, 0.9)'
    ctx.beginPath()
    ctx.arc(w * 0.78, h * 0.24, 34, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = 'rgba(254, 240, 138, 0.16)'
    ctx.beginPath()
    ctx.arc(w * 0.78, h * 0.24, 62 + Math.sin(t * 0.002) * 5, 0, Math.PI * 2)
    ctx.fill()

    // Drifting clouds
    ctx.fillStyle = 'rgba(255,255,255,0.22)'
    for (let i = 0; i < 4; i++) {
      const cx = ((t * 0.015 * (i % 2 === 0 ? 1 : 0.7) + i * w * 0.3) % (w + 180)) - 90
      const cy = 54 + (i % 2) * 44
      ctx.beginPath()
      ctx.ellipse(cx, cy, 56, 16, 0, 0, Math.PI * 2)
      ctx.ellipse(cx - 24, cy - 8, 28, 13, 0, 0, Math.PI * 2)
      ctx.ellipse(cx + 22, cy - 6, 30, 14, 0, 0, Math.PI * 2)
      ctx.fill()
    }
    // Ocean waves
    ctx.fillStyle = '#0369a1'
    ctx.fillRect(0, groundY - 34, w, 34)
    ctx.strokeStyle = 'rgba(255,255,255,0.35)'
    ctx.lineWidth = 2
    ctx.beginPath()
    for (let x = 0; x <= w; x += 24) {
      const wy = groundY - 26 + Math.sin(x * 0.04 + t * 0.004) * 3.5
      if (x === 0) ctx.moveTo(x, wy)
      else ctx.lineTo(x, wy)
    }
    ctx.stroke()
  } else if (universeId === 'jjk') {
    // Pale moon + Torii shrine silhouette
    ctx.fillStyle = 'rgba(226, 232, 240, 0.85)'
    ctx.beginPath(); ctx.arc(w * 0.5, h * 0.28, 42, 0, Math.PI * 2); ctx.fill()
    ctx.fillStyle = 'rgba(59, 130, 246, 0.14)'
    ctx.beginPath(); ctx.arc(w * 0.5, h * 0.28, 86, 0, Math.PI * 2); ctx.fill()
    // Torii gate
    ctx.fillStyle = 'rgba(15, 23, 42, 0.72)'
    const tx = w * 0.5
    ctx.fillRect(tx - 95, groundY - 140, 190, 14)
    ctx.fillRect(tx - 78, groundY - 114, 156, 9)
    ctx.fillRect(tx - 66, groundY - 134, 14, 134)
    ctx.fillRect(tx + 52, groundY - 134, 14, 134)
  } else if (universeId === 'naruto') {
    // Giant warm sun + mountain silhouettes
    ctx.fillStyle = 'rgba(254, 215, 170, 0.92)'
    ctx.beginPath(); ctx.arc(w * 0.5, groundY - 60, 68, 0, Math.PI * 2); ctx.fill()
    ctx.fillStyle = 'rgba(67, 20, 7, 0.58)'
    ctx.beginPath()
    ctx.moveTo(0, groundY)
    ctx.lineTo(w * 0.18, groundY - 95)
    ctx.lineTo(w * 0.36, groundY - 25)
    ctx.lineTo(w * 0.58, groundY - 120)
    ctx.lineTo(w * 0.82, groundY - 35)
    ctx.lineTo(w, groundY - 88)
    ctx.lineTo(w, groundY)
    ctx.closePath()
    ctx.fill()
  } else {
    // Solo Leveling dungeon rift + glowing pillars
    const rift = ctx.createRadialGradient(w * 0.5, groundY - 120, 8, w * 0.5, groundY - 120, 115)
    rift.addColorStop(0, 'rgba(216, 180, 254, 0.65)')
    rift.addColorStop(0.5, 'rgba(139, 92, 246, 0.25)')
    rift.addColorStop(1, 'transparent')
    ctx.fillStyle = rift
    ctx.beginPath(); ctx.ellipse(w * 0.5, groundY - 120, 56, 112, 0, 0, Math.PI * 2); ctx.fill()
    ctx.fillStyle = 'rgba(15, 8, 30, 0.8)'
    for (let i = 0; i < 4; i++) {
      const px = w * (0.12 + i * 0.25)
      ctx.fillRect(px - 10, groundY - 180 + (i % 2) * 30, 20, 180)
    }
  }
  ctx.restore()

  // Ground plane
  const gGrad = ctx.createLinearGradient(0, groundY, 0, h)
  if (universeId === 'one-piece') {
    gGrad.addColorStop(0, '#92400e')
    gGrad.addColorStop(1, '#451a03')
  } else if (universeId === 'naruto') {
    gGrad.addColorStop(0, '#573b26')
    gGrad.addColorStop(1, '#1c1917')
  } else {
    gGrad.addColorStop(0, '#111827')
    gGrad.addColorStop(1, '#030712')
  }
  ctx.fillStyle = gGrad
  ctx.fillRect(0, groundY, w, h - groundY)

  // Glowing horizon edge line
  ctx.strokeStyle = accent
  ctx.globalAlpha = 0.55
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(0, groundY)
  ctx.lineTo(w, groundY)
  ctx.stroke()
  ctx.globalAlpha = 1

  // Perspective deck/grid lines on floor
  ctx.strokeStyle = 'rgba(255,255,255,0.08)'
  ctx.lineWidth = 1
  for (let i = 0; i <= 10; i++) {
    const gx = (w / 10) * i
    ctx.beginPath()
    ctx.moveTo(gx, groundY)
    ctx.lineTo(w / 2 + (gx - w / 2) * 1.45, h)
    ctx.stroke()
  }
}

/**
 * Draw articulated character with distinct outfit, hair, weapons, aura & attack/gear animations.
 */
export function drawFighter(ctx, player, charId, formId, formColor, t) {
  const { x, y, facing, state, vx, animTimer, scale = 1 } = player
  const isGear5 = charId === 'luffy' && formId === 'gear-5'
  const isGear4 = charId === 'luffy' && formId === 'gear-4'
  const isGear3 = charId === 'luffy' && formId === 'gear-3'
  const isGear2 = charId === 'luffy' && formId === 'gear-2'
  const isKCM = charId === 'naruto-uzumaki' && (formId === 'kcm' || formId === 'baryon')
  const isBaryon = charId === 'naruto-uzumaki' && formId === 'baryon'
  const isJinwooMonarch = charId === 'jinwoo' && formId === 'monarch'

  ctx.save()
  ctx.translate(x, y)

  // Soft shadow on ground
  ctx.fillStyle = 'rgba(0,0,0,0.42)'
  ctx.beginPath()
  ctx.ellipse(0, 0, isGear4 ? 36 : 26, 7, 0, 0, Math.PI * 2)
  ctx.fill()

  // Aura halo behind character
  const auraR = isGear5 || isGear4 || isBaryon || isJinwooMonarch ? 78 : 54
  const auraGrad = ctx.createRadialGradient(0, -52, 8, 0, -52, auraR + Math.sin(t * 0.01) * 8)
  auraGrad.addColorStop(0, `${formColor}66`)
  auraGrad.addColorStop(0.55, `${formColor}22`)
  auraGrad.addColorStop(1, 'transparent')
  ctx.fillStyle = auraGrad
  ctx.beginPath()
  ctx.arc(0, -52, auraR + Math.sin(t * 0.01) * 8, 0, Math.PI * 2)
  ctx.fill()

  // Madara / Sasuke Susanoo giant ribcage behind character
  if (
    (charId === 'sasuke' && formId === 'susanoo') ||
    charId === 'madara'
  ) {
    ctx.save()
    ctx.strokeStyle = formColor
    ctx.globalAlpha = 0.55
    ctx.lineWidth = 4
    ctx.beginPath()
    ctx.arc(0, -64, 58 + Math.sin(t * 0.008) * 4, Math.PI * 0.85, Math.PI * 2.15)
    ctx.stroke()
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(-48, -32); ctx.quadraticCurveTo(-68, -72, -32, -108)
    ctx.moveTo(48, -32); ctx.quadraticCurveTo(68, -72, 32, -108)
    ctx.stroke()
    ctx.restore()
  }

  // Naruto KCM / Baryon chakra tails
  if (isKCM) {
    ctx.save()
    for (let i = 0; i < (isBaryon ? 6 : 4); i++) {
      const ang = -Math.PI * 0.65 - i * 0.22 + Math.sin(t * 0.009 + i) * 0.14
      const len = isBaryon ? 72 : 56
      ctx.strokeStyle = isBaryon ? '#ef4444' : '#f59e0b'
      ctx.lineWidth = 7
      ctx.lineCap = 'round'
      ctx.globalAlpha = 0.65
      ctx.beginPath()
      ctx.moveTo(-facing * 6, -34)
      ctx.quadraticCurveTo(
        -facing * Math.cos(ang) * len * 0.6,
        -45 + Math.sin(ang) * len * 0.7,
        -facing * Math.cos(ang) * len,
        -52 + Math.sin(ang) * len
      )
      ctx.stroke()
    }
    ctx.restore()
  }

  // Gear 5 / Gear 4 floating cloud steam scarf
  if (isGear5 || isGear4) {
    ctx.save()
    ctx.strokeStyle = isGear5 ? 'rgba(255,255,255,0.92)' : 'rgba(226,232,240,0.65)'
    ctx.lineWidth = isGear5 ? 9 : 7
    ctx.lineCap = 'round'
    ctx.beginPath()
    ctx.arc(0, -68, 34, Math.PI * 0.9, Math.PI * 2.1)
    ctx.stroke()
    ctx.restore()
  }

  // Facing & squash/stretch motion
  ctx.scale(facing * scale, scale)
  const bob = state === 'run'
    ? Math.abs(Math.sin(t * 0.018)) * 7
    : isGear5
      ? Math.abs(Math.sin(t * 0.014)) * 9
      : Math.sin(t * 0.006) * 2.5
  const lean = state === 'run'
    ? 0.18
    : state === 'dash'
      ? 0.34
      : isGear2
        ? 0.28
        : state === 'attack' || state === 'skill'
          ? 0.2
          : 0
  ctx.translate(0, -bob)
  ctx.rotate(lean)

  // Palette per character & form
  const palette = getCharacterPalette(charId, formId)

  // Legs (animated run / jump / kick)
  const legSwing = state === 'run' ? Math.sin(t * 0.022) * 14 : state === 'jump' ? 10 : 0
  const sanjiKick = charId === 'sanji' && (state === 'attack' || state === 'skill')

  ctx.strokeStyle = palette.legs
  ctx.lineWidth = isGear4 ? 14 : 9.5
  ctx.lineCap = 'round'

  // Back leg
  ctx.beginPath()
  ctx.moveTo(-5, -28)
  ctx.lineTo(-10 - legSwing, -4)
  ctx.stroke()

  // Front leg (extends dramatically for Sanji)
  if (sanjiKick) {
    ctx.strokeStyle = formId === 'ifrit' ? '#38bdf8' : '#f97316'
    ctx.lineWidth = 11
    ctx.beginPath()
    ctx.moveTo(4, -30)
    ctx.lineTo(44, -46)
    ctx.stroke()
    ctx.shadowColor = formId === 'ifrit' ? '#38bdf8' : '#f97316'
    ctx.shadowBlur = 18
    ctx.fillStyle = '#fff'
    ctx.beginPath(); ctx.arc(46, -47, 9, 0, Math.PI * 2); ctx.fill()
    ctx.shadowBlur = 0
  } else {
    ctx.strokeStyle = palette.legs
    ctx.beginPath()
    ctx.moveTo(5, -28)
    ctx.lineTo(10 + legSwing, -4)
    ctx.stroke()
  }

  // Cape / Coat tail (Gojo, Jin-Woo, Itachi, Law, Zoro)
  if (palette.cape) {
    const wave = Math.sin(t * 0.012) * 8 + (Math.abs(vx) > 20 ? 14 : 0)
    ctx.fillStyle = palette.cape
    ctx.beginPath()
    ctx.moveTo(-8, -62)
    ctx.lineTo(-28 - wave, -10)
    ctx.lineTo(4, -14)
    ctx.closePath()
    ctx.fill()
  }

  // Torso
  const torsoW = isGear4 ? 36 : 24
  ctx.fillStyle = palette.torso
  roundRect(ctx, -torsoW / 2, -64, torsoW, 38, 9)
  ctx.fill()

  // Luffy vest / Naruto zipper / Zoro sash details
  if (charId === 'luffy' && !isGear4) {
    ctx.fillStyle = isGear5 ? '#fde047' : '#fbbf24'
    ctx.fillRect(-torsoW / 2, -32, torsoW, 6)
    ctx.fillStyle = isGear5 ? '#f1f5f9' : '#fca5a5'
    ctx.fillRect(-5, -62, 10, 28)
  } else if (charId === 'zoro') {
    ctx.fillStyle = '#15803d'
    ctx.fillRect(-torsoW / 2, -36, torsoW, 10)
  } else if (charId === 'naruto-uzumaki' && !isKCM) {
    ctx.fillStyle = '#111827'
    ctx.fillRect(-torsoW / 2, -64, torsoW, 11)
  } else if (charId === 'itachi') {
    ctx.fillStyle = '#ef4444'
    ctx.beginPath(); ctx.arc(-2, -44, 4, 0, Math.PI * 2); ctx.arc(5, -48, 3.5, 0, Math.PI * 2); ctx.fill()
  }

  // Head
  ctx.fillStyle = palette.skin
  ctx.beginPath()
  ctx.arc(0, -78, 16, 0, Math.PI * 2)
  ctx.fill()

  // Hair silhouette
  drawHair(ctx, charId, formId, palette.hair, formColor)

  // Eyes / Blindfold
  if (charId === 'gojo' && formId !== 'void') {
    ctx.fillStyle = '#09090b'
    ctx.fillRect(-13, -84, 28, 8)
  } else {
    ctx.fillStyle = isGear5 || isKCM || isJinwooMonarch ? formColor : '#111827'
    ctx.beginPath()
    ctx.arc(6, -79, 2.5, 0, Math.PI * 2)
    ctx.fill()
    if (isGear5 || isJinwooMonarch || (charId === 'gojo' && formId === 'void')) {
      ctx.shadowColor = formColor
      ctx.shadowBlur = 10
      ctx.fillStyle = '#ffffff'
      ctx.beginPath(); ctx.arc(6, -79, 1.4, 0, Math.PI * 2); ctx.fill()
      ctx.shadowBlur = 0
    }
  }

  // Straw Hat for Luffy!
  if (charId === 'luffy') {
    ctx.fillStyle = '#facc15'
    ctx.beginPath()
    ctx.ellipse(0, -89, 24, 5.5, -0.06, 0, Math.PI * 2)
    ctx.fill()
    ctx.beginPath()
    ctx.arc(0, -89, 15, Math.PI, 0)
    ctx.fill()
    ctx.fillStyle = '#dc2626'
    ctx.fillRect(-14, -93, 28, 4)
  }

  // Igris knight plume
  if (charId === 'igris') {
    ctx.fillStyle = '#e11d48'
    ctx.beginPath()
    ctx.moveTo(-2, -94)
    ctx.quadraticCurveTo(-24 - Math.sin(t * 0.01) * 6, -110, -34, -84)
    ctx.lineTo(-10, -88)
    ctx.closePath()
    ctx.fill()
  }

  // Arm & Weapon / Attack Extension
  const atkProg = state === 'attack' || state === 'skill' ? Math.min(1, animTimer / 18) : 0
  const ext = Math.sin(atkProg * Math.PI)

  if (charId === 'luffy') {
    const reach = isGear3 ? 66 * ext + 22 : isGear2 ? 84 * ext + 20 : 72 * ext + 20
    const fistR = isGear3 || isGear5 ? 16 + ext * 18 : isGear4 ? 14 + ext * 6 : 8.5 + ext * 4
    ctx.strokeStyle = isGear4 || isGear3 ? '#1e1b2e' : palette.skin
    ctx.lineWidth = isGear3 ? 11 : 7
    ctx.beginPath()
    ctx.moveTo(8, -54)
    ctx.lineTo(reach, -56)
    ctx.stroke()
    ctx.fillStyle = isGear5 ? '#fef08a' : isGear4 || isGear3 ? '#111827' : palette.skin
    if (isGear5 || isGear4) { ctx.shadowColor = formColor; ctx.shadowBlur = 18 }
    ctx.beginPath(); ctx.arc(reach + 4, -56, fistR, 0, Math.PI * 2); ctx.fill()
    ctx.shadowBlur = 0
  } else if (charId === 'zoro') {
    // 3 swords! (Santoryu)
    const swing = ext * 1.65 - 0.5
    drawKatana(ctx, 10, -52, swing, 56, formId === 'koh' ? '#22c55e' : '#e2e8f0')
    drawKatana(ctx, -6, -50, -0.6 - ext * 1.1, 48, '#e2e8f0')
    drawKatana(ctx, 10, -72, -0.1 + ext * 0.4, 46, '#a855f7')
  } else if (charId === 'naruto-uzumaki') {
    // Spinning Rasengan / Rasenshuriken
    const rx = 24 + ext * 32
    const ry = -52
    ctx.save()
    ctx.translate(rx, ry)
    ctx.rotate(t * 0.025)
    ctx.fillStyle = isBaryon ? '#ef4444' : '#38bdf8'
    ctx.shadowColor = isBaryon ? '#ef4444' : '#38bdf8'
    ctx.shadowBlur = 18
    ctx.beginPath(); ctx.arc(0, 0, 10 + ext * 6, 0, Math.PI * 2); ctx.fill()
    ctx.strokeStyle = 'rgba(255,255,255,0.85)'
    ctx.lineWidth = 2
    ctx.beginPath(); ctx.ellipse(0, 0, 18 + ext * 8, 5, 0, 0, Math.PI * 2); ctx.stroke()
    ctx.restore()
  } else if (charId === 'jinwoo' || charId === 'igris' || charId === 'law' || charId === 'sasuke' || charId === 'yuta') {
    // Glowing blade / dagger
    const bladeLen = charId === 'law' || charId === 'igris' ? 62 : 42
    drawKatana(ctx, 12, -52, -0.35 + ext * 1.4, bladeLen, formColor)
    if (charId === 'jinwoo') {
      drawKatana(ctx, -8, -50, 0.7 - ext * 1.2, 34, '#a855f7')
    }
  } else if (charId === 'gojo') {
    // Orbiting Red & Blue orbs
    const ox1 = Math.cos(t * 0.008) * 32
    const oy1 = Math.sin(t * 0.008) * 14 - 58
    ctx.fillStyle = '#3b82f6'; ctx.shadowColor = '#3b82f6'; ctx.shadowBlur = 14
    ctx.beginPath(); ctx.arc(ox1, oy1, 7, 0, Math.PI * 2); ctx.fill()
    ctx.fillStyle = '#ef4444'; ctx.shadowColor = '#ef4444'
    ctx.beginPath(); ctx.arc(-ox1, -oy1 - 116, 7, 0, Math.PI * 2); ctx.fill()
    ctx.shadowBlur = 0
  } else {
    // Default punch arm
    ctx.strokeStyle = palette.torso
    ctx.lineWidth = 8
    ctx.beginPath()
    ctx.moveTo(8, -54)
    ctx.lineTo(28 + ext * 34, -56)
    ctx.stroke()
    ctx.fillStyle = palette.skin
    ctx.beginPath(); ctx.arc(32 + ext * 34, -56, 7, 0, Math.PI * 2); ctx.fill()
  }

  ctx.restore()
}

function drawKatana(ctx, ox, oy, angle, len, glow) {
  ctx.save()
  ctx.translate(ox, oy)
  ctx.rotate(angle)
  ctx.strokeStyle = glow
  ctx.lineWidth = 4
  ctx.shadowColor = glow
  ctx.shadowBlur = 14
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(len, 0); ctx.stroke()
  ctx.strokeStyle = '#ffffff'
  ctx.lineWidth = 1.6
  ctx.stroke()
  ctx.shadowBlur = 0
  ctx.fillStyle = '#1f2937'
  ctx.fillRect(-10, -2.5, 11, 5)
  ctx.restore()
}

function drawHair(ctx, charId, formId, hairColor, formColor) {
  ctx.fillStyle = hairColor
  ctx.beginPath()
  if (charId === 'gojo' || charId === 'naruto-uzumaki' || charId === 'yuji' || charId === 'zoro' || charId === 'sasuke') {
    // Spiky anime hair crown
    ctx.moveTo(-16, -80)
    ctx.lineTo(-20, -96); ctx.lineTo(-9, -90)
    ctx.lineTo(-4, -104); ctx.lineTo(4, -92)
    ctx.lineTo(14, -102); ctx.lineTo(16, -88)
    ctx.lineTo(20, -82); ctx.lineTo(12, -80)
    ctx.arc(0, -80, 15, 0, Math.PI, true)
  } else if (charId === 'jinwoo' || charId === 'sanji' || charId === 'itachi' || charId === 'madara' || charId === 'yuta') {
    ctx.arc(0, -82, 17, Math.PI * 0.9, Math.PI * 2.15)
    ctx.lineTo(18, -74); ctx.lineTo(6, -78); ctx.lineTo(-16, -68)
  } else {
    ctx.arc(0, -82, 16.5, Math.PI, 0)
  }
  ctx.closePath()
  if (charId === 'luffy' && formId === 'gear-5') {
    ctx.shadowColor = formColor
    ctx.shadowBlur = 16
  }
  ctx.fill()
  ctx.shadowBlur = 0
}

function getCharacterPalette(charId, formId) {
  switch (charId) {
    case 'luffy':
      if (formId === 'gear-5') return { skin: '#fed7aa', hair: '#ffffff', torso: '#f8fafc', legs: '#f8fafc', cape: null }
      if (formId === 'gear-4') return { skin: '#fed7aa', hair: '#111827', torso: '#7f1d1d', legs: '#1e3a8a', cape: null }
      if (formId === 'gear-2') return { skin: '#fca5a5', hair: '#111827', torso: '#dc2626', legs: '#1d4ed8', cape: null }
      return { skin: '#fed7aa', hair: '#111827', torso: '#dc2626', legs: '#1d4ed8', cape: null }
    case 'zoro':
      return { skin: '#fed7aa', hair: '#10b981', torso: '#14532d', legs: '#111827', cape: '#052e16' }
    case 'sanji':
      return { skin: '#fed7aa', hair: '#facc15', torso: '#0f172a', legs: '#0f172a', cape: null }
    case 'law':
      return { skin: '#fed7aa', hair: '#111827', torso: '#1e293b', legs: '#334155', cape: '#0f172a' }
    case 'gojo':
      return { skin: '#fde6d2', hair: '#f8fafc', torso: '#111827', legs: '#111827', cape: '#1e293b' }
    case 'sukuna':
      return { skin: '#fde6d2', hair: '#fb7185', torso: '#f1f5f9', legs: '#1f2937', cape: '#7f1d1d' }
    case 'yuji':
      return { skin: '#fde6d2', hair: '#fda4af', torso: '#1e293b', legs: '#111827', cape: '#dc2626' }
    case 'naruto-uzumaki':
      if (formId === 'baryon') return { skin: '#fed7aa', hair: '#fde047', torso: '#ea580c', legs: '#7c2d12', cape: '#dc2626' }
      if (formId === 'kcm') return { skin: '#fef08a', hair: '#fef08a', torso: '#f59e0b', legs: '#ea580c', cape: '#f59e0b' }
      return { skin: '#fed7aa', hair: '#facc15', torso: '#f97316', legs: '#ea580c', cape: formId === 'sage' ? '#b91c1c' : null }
    case 'sasuke':
      return { skin: '#fde6d2', hair: '#111827', torso: '#1e1b4b', legs: '#111827', cape: '#312e81' }
    case 'itachi':
      return { skin: '#fde6d2', hair: '#111827', torso: '#09090b', legs: '#111827', cape: '#18181b' }
    case 'madara':
      return { skin: '#fde6d2', hair: '#09090b', torso: '#7f1d1d', legs: '#111827', cape: '#450a0a' }
    case 'jinwoo':
      return { skin: '#fde6d2', hair: '#0f172a', torso: '#09090b', legs: '#0f172a', cape: '#1e1b4b' }
    case 'igris':
      return { skin: '#1f2937', hair: '#e11d48', torso: '#18181b', legs: '#09090b', cape: '#9f1239' }
    case 'beru':
      return { skin: '#1e1b4b', hair: '#a855f7', torso: '#0f0a22', legs: '#1e1b4b', cape: '#581c87' }
    case 'bellion':
      return { skin: '#1e1b4b', hair: '#6366f1', torso: '#18181b', legs: '#09090b', cape: '#312e81' }
    default:
      return { skin: '#fde6d2', hair: '#111827', torso: '#1f2937', legs: '#111827', cape: null }
  }
}

export function drawTrainingDummy(ctx, dummy, groundY, accent) {
  ctx.save()
  ctx.translate(dummy.x, groundY)
  ctx.rotate(dummy.wobble)

  // Shadow
  ctx.fillStyle = 'rgba(0,0,0,0.4)'
  ctx.beginPath(); ctx.ellipse(0, 0, 22, 6, 0, 0, Math.PI * 2); ctx.fill()

  // Post
  ctx.fillStyle = '#334155'
  ctx.fillRect(-5, -92, 10, 92)

  // Crystal / Body
  const flash = dummy.hitFlash > 0
  ctx.fillStyle = flash ? '#ffffff' : 'rgba(15, 23, 42, 0.85)'
  ctx.strokeStyle = flash ? '#ffffff' : accent
  ctx.lineWidth = 2.5
  roundRect(ctx, -20, -84, 40, 56, 12)
  ctx.fill()
  ctx.stroke()

  // Core ring
  ctx.strokeStyle = flash ? '#fff' : accent
  ctx.beginPath(); ctx.arc(0, -56, 9, 0, Math.PI * 2); ctx.stroke()

  // Head target
  ctx.fillStyle = flash ? '#ffffff' : '#1e293b'
  ctx.beginPath(); ctx.arc(0, -100, 15, 0, Math.PI * 2); ctx.fill()
  ctx.stroke()

  ctx.restore()
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.lineTo(x + w - r, y)
  ctx.quadraticCurveTo(x + w, y, x + w, y + r)
  ctx.lineTo(x + w, y + h - r)
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  ctx.lineTo(x + r, y + h)
  ctx.quadraticCurveTo(x, y + h, x, y + h - r)
  ctx.lineTo(x, y + r)
  ctx.quadraticCurveTo(x, y, x + r, y)
  ctx.closePath()
}
