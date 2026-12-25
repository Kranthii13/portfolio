let lastOrigin = null
let lastOriginEl = null
let scrollLockCount = 0
let prevBodyOverflow = ''
let prevBodyPaddingRight = ''
const hiddenOriginMap = new WeakMap()
let activeMorphCleanup = null

/**
 * Reference-counted scroll lock that ONLY locks document.body (never documentElement),
 * preserves window.scrollY without jumping, and compensates for scrollbar width so
 * cards and morph animations never shift horizontally when a modal opens.
 */
export function lockBodyScroll() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return
  if (scrollLockCount === 0) {
    prevBodyOverflow = document.body.style.overflow
    prevBodyPaddingRight = document.body.style.paddingRight
    const scrollbarW = Math.max(0, window.innerWidth - document.documentElement.clientWidth)
    if (scrollbarW > 0) {
      document.body.style.paddingRight = `${scrollbarW}px`
    }
    document.body.style.overflow = 'hidden'
    document.body.dataset.modalOpen = 'true'
  }
  scrollLockCount += 1
}

export function unlockBodyScroll() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return
  if (scrollLockCount <= 0) return
  scrollLockCount -= 1
  if (scrollLockCount === 0) {
    document.body.style.overflow = prevBodyOverflow
    document.body.style.paddingRight = prevBodyPaddingRight
    delete document.body.dataset.modalOpen
  }
}

function getSurfaceBg(el, fallback = 'var(--bg-surface-solid, #111318)') {
  try {
    const bg = getComputedStyle(el).backgroundColor
    if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') return bg
  } catch {}
  return fallback
}

function getRadiusStr(el, fallback = '20px') {
  try {
    return getComputedStyle(el).borderRadius || fallback
  } catch {
    return fallback
  }
}

function rectFromEl(el) {
  if (!(el instanceof Element) || !el.isConnected) return null
  const r = el.getBoundingClientRect()
  if (r.width === 0 || r.height === 0) return null
  return {
    left: r.left,
    top: r.top,
    width: r.width,
    height: r.height,
    x: r.left + r.width / 2,
    y: r.top + r.height / 2,
    radius: getRadiusStr(el),
    bg: getSurfaceBg(el),
    at: Date.now()
  }
}

export function captureOrigin(el) {
  if (typeof window === 'undefined' || !(el instanceof Element)) return null
  const r = rectFromEl(el)
  if (!r) return null
  lastOrigin = r
  lastOriginEl = el
  return r
}

export function hideOriginSource(el) {
  if (!(el instanceof Element) || !el.isConnected) return
  if (!hiddenOriginMap.has(el)) {
    hiddenOriginMap.set(el, {
      opacity: el.style.opacity
    })
  }
  el.style.opacity = '0'
}

export function restoreOriginSource(el) {
  if (!(el instanceof Element)) return
  const prev = hiddenOriginMap.get(el)
  hiddenOriginMap.delete(el)
  el.style.opacity = prev ? prev.opacity : ''
}

if (typeof window !== 'undefined' && !window.__kbOriginListenerInstalled) {
  window.__kbOriginListenerInstalled = true
  window.addEventListener(
    'pointerdown',
    (e) => {
      if (e.target instanceof Element && e.target.closest('.cmd-overlay, .pcs-backdrop, .modal-backdrop')) {
        return
      }
      const target =
        e.target instanceof Element
          ? e.target.closest('[data-project-card-id], .project-glass-card, article, button, a, [role="button"]') || e.target
          : null
      if (!target || typeof target.getBoundingClientRect !== 'function') return
      captureOrigin(target)
    },
    true
  )
}

function resolveSourceEl(selector = null) {
  if (selector && typeof document !== 'undefined') {
    const found = document.querySelector(selector)
    if (found && found.isConnected) {
      const r = found.getBoundingClientRect()
      if (r.width > 0 && r.height > 0) return found
    }
  }
  if (lastOriginEl && lastOriginEl.isConnected) {
    const r = lastOriginEl.getBoundingClientRect()
    if (r.width > 0 && r.height > 0) return lastOriginEl
  }
  return null
}

function makeLightCardGhost(cardEl, cardRect) {
  const clone = cardEl.cloneNode(true)
  clone.removeAttribute?.('id')
  clone.removeAttribute?.('data-project-card-id')
  clone.querySelectorAll?.('[id]').forEach((n) => n.removeAttribute('id'))
  clone.classList.add('kb-gpu-ghost')
  clone.style.position = 'fixed'
  clone.style.left = `${cardRect.left}px`
  clone.style.top = `${cardRect.top}px`
  clone.style.width = `${cardRect.width}px`
  clone.style.height = `${cardRect.height}px`
  clone.style.margin = '0'
  clone.style.zIndex = '3310'
  clone.style.opacity = '1'
  clone.style.pointerEvents = 'none'
  clone.style.transformOrigin = '50% 50%'
  return clone
}

function makeGpuPlate(modalRect, bg, radius) {
  const plate = document.createElement('div')
  plate.className = 'kb-gpu-plate'
  plate.style.left = `${modalRect.left}px`
  plate.style.top = `${modalRect.top}px`
  plate.style.width = `${modalRect.width}px`
  plate.style.height = `${modalRect.height}px`
  plate.style.borderRadius = radius || '22px'
  plate.style.background = bg || 'var(--bg-surface-solid, #111318)'
  return plate
}

/**
 * 100% GPU-composited (transform + opacity ONLY) card-to-modal morph.
 * Zero left/top/width/height animation, zero border-radius animation, zero modal cloning!
 */
export function playOriginEnter(modalEl, selectorFallback = null, { hideSource = true } = {}) {
  if (!modalEl || typeof modalEl.animate !== 'function') return null
  if (activeMorphCleanup) {
    activeMorphCleanup()
    activeMorphCleanup = null
  }

  modalEl.getAnimations().forEach((a) => a.cancel())
  modalEl.style.visibility = ''
  modalEl.style.transformOrigin = '50% 50%'
  modalEl.style.transform = ''
  modalEl.style.opacity = ''

  const srcEl = resolveSourceEl(selectorFallback)
  const cardRect = srcEl ? rectFromEl(srcEl) : (lastOrigin && Date.now() - lastOrigin.at <= 4000 ? lastOrigin : null)
  const modalRect = rectFromEl(modalEl)
  if (!cardRect || !modalRect) return null

  if (selectorFallback) modalEl.dataset.flipSelector = selectorFallback
  if (hideSource && srcEl) {
    hideOriginSource(srcEl)
    modalEl.__kbHiddenSrc = srcEl
  }

  const isSmall = cardRect.width < 110 && cardRect.height < 64
  const dx = Math.round(cardRect.x - modalRect.x)
  const dy = Math.round(cardRect.y - modalRect.y)
  const sx = Math.max(0.08, Math.min(1, cardRect.width / Math.max(1, modalRect.width)))
  const sy = Math.max(0.06, Math.min(1, cardRect.height / Math.max(1, modalRect.height)))
  const duration = isSmall ? 300 : 360
  const ease = 'cubic-bezier(0.22, 1, 0.36, 1)'

  const plate = makeGpuPlate(modalRect, modalRect.bg, modalRect.radius)
  document.body.appendChild(plate)

  const ghost = !isSmall && srcEl ? makeLightCardGhost(srcEl, cardRect) : null
  if (ghost) document.body.appendChild(ghost)

  const anims = []
  // 1. Empty GPU plate morphs exact 4-edge card silhouette -> modal silhouette at 120fps
  anims.push(
    plate.animate(
      [
        { transform: `translate3d(${dx}px, ${dy}px, 0) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`, opacity: 0.95 },
        { transform: 'translate3d(0, 0, 0) scale(1, 1)', opacity: 1 }
      ],
      { duration, easing: ease, fill: 'forwards' }
    )
  )

  // 2. Real modal smoothly glides & fades in on top (zero cloning, crisp uniform scale!)
  const modalStartScale = isSmall ? 0.88 : 0.84
  anims.push(
    modalEl.animate(
      [
        { transform: `translate3d(${Math.round(dx * 0.35)}px, ${Math.round(dy * 0.35)}px, 0) scale(${modalStartScale})`, opacity: 0 },
        { transform: 'translate3d(0, 0, 0) scale(1)', opacity: 1 }
      ],
      { duration, easing: ease, fill: 'both' }
    )
  )

  // 3. Lightweight card face lifts slightly & dissolves directly into the growing plate
  if (ghost) {
    anims.push(
      ghost.animate(
        [
          { transform: 'translate3d(0, 0, 0) scale(1)', opacity: 1 },
          { transform: `translate3d(${Math.round(-dx * 0.3)}px, ${Math.round(-dy * 0.3)}px, 0) scale(1.12)`, opacity: 0 }
        ],
        { duration: Math.round(duration * 0.62), easing: ease, fill: 'forwards' }
      )
    )
  }

  let done = false
  const finish = () => {
    if (done) return
    done = true
    plate.remove()
    ghost?.remove()
    modalEl.getAnimations().forEach((a) => a.cancel())
    modalEl.style.transform = ''
    modalEl.style.opacity = ''
    if (activeMorphCleanup === cleanup) activeMorphCleanup = null
  }
  const timer = window.setTimeout(finish, duration + 40)
  const cleanup = () => {
    clearTimeout(timer)
    anims.forEach((a) => a.cancel())
    finish()
  }
  activeMorphCleanup = cleanup
  anims[0].onfinish = () => {
    clearTimeout(timer)
    finish()
  }
  return cleanup
}

/**
 * 100% GPU-composited close: modal softens into the shrinking empty plate while
 * the lightweight card face glides & lands cleanly at opacity: 1 right on top of
 * the real card slot (zero layout thrash, zero blink!).
 */
export function playOriginExit(modalEl, selectorFallback = null, onDone) {
  if (activeMorphCleanup) {
    activeMorphCleanup()
    activeMorphCleanup = null
  }

  const sel = selectorFallback || modalEl?.dataset?.flipSelector || null
  const savedSrc = modalEl?.__kbHiddenSrc || null
  const liveSrc = resolveSourceEl(sel)

  const restoreAll = () => {
    if (savedSrc) restoreOriginSource(savedSrc)
    if (liveSrc && liveSrc !== savedSrc) restoreOriginSource(liveSrc)
    if (modalEl) modalEl.__kbHiddenSrc = null
  }

  if (!modalEl || typeof modalEl.animate !== 'function') {
    restoreAll()
    onDone?.()
    return null
  }

  const modalRect = rectFromEl(modalEl)
  const cardRect = liveSrc ? rectFromEl(liveSrc) : lastOrigin
  if (!modalRect || !cardRect) {
    restoreAll()
    onDone?.()
    return null
  }

  if (liveSrc && liveSrc !== savedSrc) {
    if (savedSrc) restoreOriginSource(savedSrc)
    hideOriginSource(liveSrc)
    modalEl.__kbHiddenSrc = liveSrc
  }

  modalEl.getAnimations().forEach((a) => a.cancel())

  const isSmall = cardRect.width < 110 && cardRect.height < 64
  const dx = Math.round(cardRect.x - modalRect.x)
  const dy = Math.round(cardRect.y - modalRect.y)
  const sx = Math.max(0.08, Math.min(1, cardRect.width / Math.max(1, modalRect.width)))
  const sy = Math.max(0.06, Math.min(1, cardRect.height / Math.max(1, modalRect.height)))
  const duration = isSmall ? 260 : 320
  const ease = 'cubic-bezier(0.22, 1, 0.36, 1)'

  const plate = makeGpuPlate(modalRect, modalRect.bg, modalRect.radius)
  document.body.appendChild(plate)

  const ghost = !isSmall && liveSrc ? makeLightCardGhost(liveSrc, cardRect) : null
  if (ghost) {
    ghost.style.opacity = '0'
    document.body.appendChild(ghost)
  }

  const anims = []
  // 1. Empty GPU plate smoothly shrinks exact modal frame -> exact card frame
  anims.push(
    plate.animate(
      [
        { transform: 'translate3d(0, 0, 0) scale(1, 1)', opacity: 1 },
        { transform: `translate3d(${dx}px, ${dy}px, 0) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`, opacity: isSmall ? 0 : 0.96 }
      ],
      { duration, easing: ease, fill: 'forwards' }
    )
  )

  // 2. Real modal softly scales & dissolves straight into the shrinking plate
  anims.push(
    modalEl.animate(
      [
        { transform: 'translate3d(0, 0, 0) scale(1)', opacity: 1 },
        { transform: `translate3d(${Math.round(dx * 0.4)}px, ${Math.round(dy * 0.4)}px, 0) scale(${isSmall ? 0.88 : 0.82})`, opacity: 0 }
      ],
      { duration: Math.round(duration * 0.68), easing: ease, fill: 'forwards' }
    )
  )

  // 3. Real card face glides from slightly scaled/offset right down onto exact card slot at opacity: 1
  if (ghost) {
    anims.push(
      ghost.animate(
        [
          { transform: `translate3d(${Math.round(-dx * 0.25)}px, ${Math.round(-dy * 0.25)}px, 0) scale(1.1)`, opacity: 0, offset: 0 },
          { transform: `translate3d(${Math.round(-dx * 0.16)}px, ${Math.round(-dy * 0.16)}px, 0) scale(1.06)`, opacity: 0.4, offset: 0.3 },
          { transform: 'translate3d(0, 0, 0) scale(1)', opacity: 1, offset: 1 }
        ],
        { duration, easing: ease, fill: 'forwards' }
      )
    )
  }

  let done = false
  const finish = () => {
    if (done) return
    done = true
    restoreAll()
    plate.remove()
    ghost?.remove()
    if (activeMorphCleanup === cleanup) activeMorphCleanup = null
    onDone?.()
  }
  const timer = window.setTimeout(finish, duration + 40)
  const cleanup = () => {
    clearTimeout(timer)
    anims.forEach((a) => a.cancel())
    finish()
  }
  activeMorphCleanup = cleanup
  anims[0].onfinish = () => {
    clearTimeout(timer)
    finish()
  }
  return cleanup
}
