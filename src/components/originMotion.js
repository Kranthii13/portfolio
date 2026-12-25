import { flushSync } from 'react-dom'

let lastOrigin = null
let lastOriginEl = null
let scrollLockCount = 0
let prevBodyOverflow = ''
let prevBodyPaddingRight = ''
let lockedTouchStartY = null
let lockedTouchOnInteractive = false
let activeBlobCleanup = null
let activeTransition = null

// ---------------------------------------------------------------------------
// Bulletproof reference-counted scroll lock (zero window.scrollY jump)
// ---------------------------------------------------------------------------
function shouldAllowModalScroll(target, deltaY) {
  if (!(target instanceof Element)) return false
  const scroller = target.closest('.pcs-body, .cmd-list, .compare-modal, .modal-body')
  if (!scroller) return false
  if (scroller.scrollHeight <= scroller.clientHeight + 1) return false
  if (typeof deltaY === 'number') {
    if (deltaY < 0 && scroller.scrollTop <= 0) return false
    if (deltaY > 0 && scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 1) return false
  }
  return true
}

function onLockedWheel(e) {
  if (!shouldAllowModalScroll(e.target, e.deltaY)) e.preventDefault()
}

function onLockedTouchStart(e) {
  lockedTouchStartY = e.touches?.[0]?.clientY ?? null
  lockedTouchOnInteractive =
    e.target instanceof Element &&
    Boolean(e.target.closest('button, a, input, textarea, select, [role="button"], [role="tab"]'))
}

function onLockedTouchMove(e) {
  // Never cancel touchmove on buttons/links/inputs or tiny jitter, otherwise mobile taps fail to fire click
  if (lockedTouchOnInteractive) return
  const currY = e.touches?.[0]?.clientY
  if (lockedTouchStartY !== null && typeof currY === 'number') {
    const deltaY = lockedTouchStartY - currY
    if (Math.abs(deltaY) < 6) return
    if (!shouldAllowModalScroll(e.target, deltaY)) e.preventDefault()
    return
  }
  if (!shouldAllowModalScroll(e.target, null)) e.preventDefault()
}

function onLockedTouchEnd() {
  lockedTouchStartY = null
  lockedTouchOnInteractive = false
}

export function lockBodyScroll() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return
  if (scrollLockCount === 0) {
    prevBodyOverflow = document.body.style.overflow
    prevBodyPaddingRight = document.body.style.paddingRight
    const scrollbarW = Math.max(0, window.innerWidth - document.documentElement.clientWidth)
    if (scrollbarW > 0) document.body.style.paddingRight = `${scrollbarW}px`
    document.body.style.overflow = 'hidden'
    document.body.dataset.modalOpen = 'true'
    window.addEventListener('wheel', onLockedWheel, { passive: false })
    window.addEventListener('touchstart', onLockedTouchStart, { passive: true })
    window.addEventListener('touchmove', onLockedTouchMove, { passive: false })
    window.addEventListener('touchend', onLockedTouchEnd, { passive: true })
    window.addEventListener('touchcancel', onLockedTouchEnd, { passive: true })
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
    lockedTouchStartY = null
    lockedTouchOnInteractive = false
    window.removeEventListener('wheel', onLockedWheel)
    window.removeEventListener('touchstart', onLockedTouchStart)
    window.removeEventListener('touchmove', onLockedTouchMove)
    window.removeEventListener('touchend', onLockedTouchEnd)
    window.removeEventListener('touchcancel', onLockedTouchEnd)
  }
}

// ---------------------------------------------------------------------------
// Origin tracking
// ---------------------------------------------------------------------------
function rectFromEl(el) {
  if (!(el instanceof Element) || !el.isConnected) return null
  const r = el.getBoundingClientRect()
  if (r.width === 0 || r.height === 0) return null
  let radius = '18px'
  let bg = 'var(--bg-surface-solid, #111318)'
  try {
    const cs = getComputedStyle(el)
    radius = cs.borderRadius || radius
    if (cs.backgroundColor && cs.backgroundColor !== 'rgba(0, 0, 0, 0)' && cs.backgroundColor !== 'transparent') {
      bg = cs.backgroundColor
    }
  } catch {}
  return { left: r.left, top: r.top, width: r.width, height: r.height, x: r.left + r.width / 2, y: r.top + r.height / 2, radius, bg, at: Date.now() }
}

export function captureOrigin(el) {
  if (typeof window === 'undefined' || !(el instanceof Element)) return null
  const r = rectFromEl(el)
  if (!r) return null
  lastOrigin = r
  lastOriginEl = el
  return r
}

if (typeof window !== 'undefined' && !window.__kbOriginListenerInstalled) {
  window.__kbOriginListenerInstalled = true
  window.addEventListener(
    'pointerdown',
    (e) => {
      if (e.target instanceof Element && e.target.closest('.cmd-overlay, .pcs-backdrop, .modal-backdrop')) return
      const target =
        e.target instanceof Element
          ? e.target.closest('[data-project-card-id], .project-glass-card, article, button, a, [role="button"]') || e.target
          : null
      if (target) captureOrigin(target)
    },
    true
  )
}

function getCardTarget(cardId) {
  if (cardId == null || typeof document === 'undefined') return null
  const el = document.querySelector(`[data-project-card-id="${cardId}"]`)
  if (!el) return null
  // Use the outermost swipe wrapper on WorkPage so overflow:hidden never clips the snapshot
  return el.closest('.ik-swipe-shell') || el
}

// ---------------------------------------------------------------------------
// 1. Native View Transitions API for Cards (single GPU-composited morph,
//    zero DOM clones, zero ghost overlap, symmetric open & close!)
// ---------------------------------------------------------------------------
export function runCardViewTransition({ cardId, opening, update }) {
  if (typeof document === 'undefined') {
    update?.()
    return
  }

  let updated = false
  const runUpdate = () => {
    if (updated) return
    updated = true
    update?.()
  }

  const clearVtState = () => {
    document.documentElement.classList.remove('kb-card-vt')
    document.querySelectorAll('[style*="view-transition-name"]').forEach((n) => {
      if (n.style.viewTransitionName === 'kb-project-morph') n.style.viewTransitionName = ''
    })
  }

  const supportsVT =
    typeof document.startViewTransition === 'function' &&
    !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

  if (!supportsVT) {
    runUpdate()
    return
  }

  if (activeTransition) {
    try { activeTransition.skipTransition() } catch {}
    activeTransition = null
  }
  clearVtState()

  const root = document.documentElement
  const cardEl = getCardTarget(cardId)
  const modalEl = document.querySelector('.pcs-modal')

  // Skip VT if source/target element is missing (prevents stuck snapshots on mobile)
  if ((opening && !cardEl) || (!opening && (!modalEl || !cardEl))) {
    runUpdate()
    return
  }

  root.classList.add('kb-card-vt')
  if (opening && cardEl) {
    cardEl.style.viewTransitionName = 'kb-project-morph'
  } else if (!opening && modalEl) {
    modalEl.style.viewTransitionName = 'kb-project-morph'
  }

  let vt = null
  try {
    vt = document.startViewTransition(() => {
      clearVtState()
      root.classList.add('kb-card-vt')

      flushSync(() => {
        runUpdate()
      })

      if (opening) {
        const nextModal = document.querySelector('.pcs-modal')
        if (nextModal) nextModal.style.viewTransitionName = 'kb-project-morph'
      } else {
        const nextCard = getCardTarget(cardId)
        if (nextCard) nextCard.style.viewTransitionName = 'kb-project-morph'
      }
    })
  } catch {
    clearVtState()
    runUpdate()
    return
  }

  activeTransition = vt
  let cleaned = false
  const cleanup = () => {
    if (cleaned) return
    cleaned = true
    clearTimeout(safetyTimer)
    if (activeTransition === vt) activeTransition = null
    clearVtState()
  }
  const safetyTimer = window.setTimeout(cleanup, 650)
  vt.ready?.catch(cleanup)
  vt.updateCallbackDone?.catch(() => {
    runUpdate()
    cleanup()
  })
  vt.finished.then(cleanup, cleanup)
}

// ---------------------------------------------------------------------------
// 2. Backdrop color fade (keeps overlay opacity: 1 so child modal never dims)
// ---------------------------------------------------------------------------
export function fadeBackdrop(el, direction, duration = 360) {
  if (!el || typeof el.animate !== 'function') return null
  el.getAnimations().forEach((a) => a.cancel())
  const baseBg = el.dataset.baseBg || getComputedStyle(el).backgroundColor
  if (!el.dataset.baseBg && baseBg && baseBg !== 'rgba(0, 0, 0, 0)' && baseBg !== 'transparent') {
    el.dataset.baseBg = baseBg
  }
  const m = (el.dataset.baseBg || baseBg || 'rgba(3, 6, 15, 0.78)').match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/)
  const solid = `rgba(${m ? m[1] : '3'}, ${m ? m[2] : '6'}, ${m ? m[3] : '15'}, ${m && m[4] != null ? m[4] : '0.78'})`
  const clear = `rgba(${m ? m[1] : '3'}, ${m ? m[2] : '6'}, ${m ? m[3] : '15'}, 0)`
  return el.animate(
    direction === 'in'
      ? [{ backgroundColor: clear }, { backgroundColor: solid }]
      : [{ backgroundColor: solid }, { backgroundColor: clear }],
    { duration, easing: 'linear', fill: 'forwards' }
  )
}

// ---------------------------------------------------------------------------
// 3. Pure empty-shape blob morph for small icon/button triggers (CommandPalette)
// ---------------------------------------------------------------------------
function pulseIcon(el, mode = 'absorb') {
  if (!(el instanceof Element) || !el.isConnected || typeof el.animate !== 'function') return
  el.animate(
    mode === 'absorb'
      ? [{ transform: 'scale(1)' }, { transform: 'scale(1.14)', offset: 0.42 }, { transform: 'scale(1)' }]
      : [{ transform: 'scale(1)' }, { transform: 'scale(0.9)', offset: 0.35 }, { transform: 'scale(1)' }],
    { duration: 280, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
  )
}

function resolveTriggerEl(selector) {
  if (selector && typeof document !== 'undefined') {
    const found = document.querySelector(selector)
    if (found && found.isConnected) {
      const r = found.getBoundingClientRect()
      if (r.width > 0 && r.height > 0) return found
    }
  }
  return lastOriginEl && lastOriginEl.isConnected ? lastOriginEl : null
}

export function playIconBlobEnter(modalEl, selectorFallback = '.util-cmd-btn') {
  if (!modalEl || typeof modalEl.animate !== 'function') return null
  if (activeBlobCleanup) {
    activeBlobCleanup()
    activeBlobCleanup = null
  }
  const srcEl = resolveTriggerEl(selectorFallback)
  const cardRect = srcEl ? rectFromEl(srcEl) : lastOrigin
  const modalRect = rectFromEl(modalEl)
  if (!cardRect || !modalRect) return null

  const startRadius = cardRect.radius || '999px'
  const endRadius = modalRect.radius || '18px'
  const isCircle = parseFloat(startRadius) >= Math.min(cardRect.width, cardRect.height) * 0.45
  const blobStartRadius = isCircle ? '999px' : startRadius
  const modalBorder = (() => {
    try { return getComputedStyle(modalEl).border || '1px solid var(--border-strong)' } catch { return '1px solid var(--border-strong)' }
  })()

  pulseIcon(srcEl, 'launch')

  const blob = document.createElement('div')
  blob.className = 'kb-icon-blob'
  blob.style.left = `${cardRect.left}px`
  blob.style.top = `${cardRect.top}px`
  blob.style.width = `${cardRect.width}px`
  blob.style.height = `${cardRect.height}px`
  blob.style.borderRadius = blobStartRadius
  blob.style.backgroundColor = modalRect.bg || 'var(--bg-surface-solid)'
  blob.style.border = modalBorder
  blob.style.zIndex = '0'

  const host = modalEl.parentElement || document.body
  modalEl.style.position = 'relative'
  modalEl.style.zIndex = '1'
  modalEl.style.opacity = '0'
  modalEl.style.pointerEvents = 'none'
  host.appendChild(blob)

  const blobExpand = blob.animate(
    [
      { left: `${cardRect.left}px`, top: `${cardRect.top}px`, width: `${cardRect.width}px`, height: `${cardRect.height}px`, borderRadius: blobStartRadius, opacity: 0.96 },
      { left: `${modalRect.left}px`, top: `${modalRect.top}px`, width: `${modalRect.width}px`, height: `${modalRect.height}px`, borderRadius: endRadius, opacity: 1 }
    ],
    { duration: 280, easing: 'cubic-bezier(0.2, 0.9, 0.3, 1)', fill: 'forwards' }
  )
  const contentIn = modalEl.animate(
    [
      { opacity: 0, offset: 0 },
      { opacity: 0, offset: 0.2 },
      { opacity: 1, offset: 0.72 },
      { opacity: 1, offset: 1 }
    ],
    { duration: 300, easing: 'linear', fill: 'forwards' }
  )

  let done = false
  const finish = () => {
    if (done) return
    done = true
    blob.remove()
    modalEl.getAnimations().forEach((a) => a.cancel())
    modalEl.style.opacity = ''
    modalEl.style.pointerEvents = ''
    modalEl.style.position = ''
    modalEl.style.zIndex = ''
    if (activeBlobCleanup === cleanup) activeBlobCleanup = null
  }
  const timer = window.setTimeout(finish, 340)
  const cleanup = () => {
    clearTimeout(timer)
    blobExpand.cancel()
    contentIn.cancel()
    finish()
  }
  activeBlobCleanup = cleanup
  contentIn.onfinish = () => {
    clearTimeout(timer)
    finish()
  }
  return cleanup
}

export function playIconBlobExit(modalEl, selectorFallback = '.util-cmd-btn', onDone) {
  if (activeBlobCleanup) {
    activeBlobCleanup()
    activeBlobCleanup = null
  }
  const srcEl = resolveTriggerEl(selectorFallback)
  const modalRect = modalEl ? rectFromEl(modalEl) : null
  const cardRect = srcEl ? rectFromEl(srcEl) : lastOrigin
  if (!modalEl || !modalRect || !cardRect || typeof modalEl.animate !== 'function') {
    onDone?.()
    return null
  }

  const startRadius = modalRect.radius || '18px'
  const targetRadius = cardRect.radius || '999px'
  const isCircle = parseFloat(targetRadius) >= Math.min(cardRect.width, cardRect.height) * 0.45
  const blobEndRadius = isCircle ? '999px' : targetRadius
  const modalBorder = (() => {
    try { return getComputedStyle(modalEl).border || '1px solid var(--border-strong)' } catch { return '1px solid var(--border-strong)' }
  })()

  const blob = document.createElement('div')
  blob.className = 'kb-icon-blob'
  blob.style.left = `${modalRect.left}px`
  blob.style.top = `${modalRect.top}px`
  blob.style.width = `${modalRect.width}px`
  blob.style.height = `${modalRect.height}px`
  blob.style.borderRadius = startRadius
  blob.style.backgroundColor = modalRect.bg || 'var(--bg-surface-solid)'
  blob.style.border = modalBorder
  blob.style.zIndex = '0'

  const host = modalEl.parentElement || document.body
  modalEl.style.position = 'relative'
  modalEl.style.zIndex = '1'
  host.appendChild(blob)

  const contentFade = modalEl.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 120, easing: 'linear', fill: 'forwards' })
  const blobShrink = blob.animate(
    [
      { left: `${modalRect.left}px`, top: `${modalRect.top}px`, width: `${modalRect.width}px`, height: `${modalRect.height}px`, borderRadius: startRadius, opacity: 1, offset: 0 },
      { left: `${modalRect.left}px`, top: `${modalRect.top}px`, width: `${modalRect.width}px`, height: `${modalRect.height}px`, borderRadius: startRadius, opacity: 1, offset: 0.14 },
      { left: `${cardRect.left}px`, top: `${cardRect.top}px`, width: `${cardRect.width}px`, height: `${cardRect.height}px`, borderRadius: blobEndRadius, opacity: 1, offset: 0.86 },
      { left: `${cardRect.left}px`, top: `${cardRect.top}px`, width: `${cardRect.width}px`, height: `${cardRect.height}px`, borderRadius: blobEndRadius, opacity: 0, offset: 1 }
    ],
    { duration: 340, easing: 'cubic-bezier(0.32, 0, 0.2, 1)', fill: 'forwards' }
  )

  let done = false
  const absorbTimer = window.setTimeout(() => { if (srcEl) pulseIcon(srcEl, 'absorb') }, 250)
  const finish = () => {
    if (done) return
    done = true
    clearTimeout(absorbTimer)
    blob.remove()
    modalEl.style.position = ''
    modalEl.style.zIndex = ''
    if (activeBlobCleanup === cleanup) activeBlobCleanup = null
    onDone?.()
  }
  const timer = window.setTimeout(finish, 400)
  const cleanup = () => {
    clearTimeout(timer)
    clearTimeout(absorbTimer)
    contentFade.cancel()
    blobShrink.cancel()
    finish()
  }
  activeBlobCleanup = cleanup
  blobShrink.onfinish = () => {
    clearTimeout(timer)
    finish()
  }
  return cleanup
}
