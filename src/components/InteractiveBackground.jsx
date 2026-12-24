import { useEffect, useRef } from 'react'

export function InteractiveBackground({ isDark }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = canvas.getContext('2d')
    let animationFrameId
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let width = window.innerWidth
    let height = window.innerHeight

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    // Subtle floating constellation nodes
    const nodeCount = Math.min(Math.floor((width * height) / 42000), 34)
    const nodes = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.24,
      vy: (Math.random() - 0.5) * 0.24,
      r: 1.2 + Math.random() * 1.4
    }))

    const targetMouse = { x: width * 0.5, y: height * 0.28 }
    const currentMouse = { x: width * 0.5, y: height * 0.28 }
    const ripples = []

    const handlePointerMove = (e) => {
      targetMouse.x = e.clientX
      targetMouse.y = e.clientY
    }

    const handlePointerDown = (e) => {
      if (prefersReduced) return
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 8,
        maxRadius: 210,
        alpha: isDark ? 0.28 : 0.16
      })
    }

    window.addEventListener('mousemove', handlePointerMove, { passive: true })
    window.addEventListener('mousedown', handlePointerDown)

    const render = () => {
      ctx.clearRect(0, 0, width, height)

      // Smooth cursor interpolation
      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.08
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.08

      // Cursor spotlight aura
      const spotlightRadius = 460
      const gradient = ctx.createRadialGradient(
        currentMouse.x,
        currentMouse.y,
        0,
        currentMouse.x,
        currentMouse.y,
        spotlightRadius
      )
      if (isDark) {
        gradient.addColorStop(0, 'rgba(59, 130, 246, 0.14)')
        gradient.addColorStop(0.45, 'rgba(139, 92, 246, 0.07)')
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)')
      } else {
        gradient.addColorStop(0, 'rgba(59, 130, 246, 0.09)')
        gradient.addColorStop(0.5, 'rgba(139, 92, 246, 0.035)')
        gradient.addColorStop(1, 'rgba(250, 250, 252, 0)')
      }
      ctx.fillStyle = gradient
      ctx.beginPath()
      ctx.arc(currentMouse.x, currentMouse.y, spotlightRadius, 0, Math.PI * 2)
      ctx.fill()

      // Constellation particles & fine lines
      if (!prefersReduced) {
        const dotColor = isDark ? 'rgba(148, 163, 184, 0.34)' : 'rgba(59, 130, 246, 0.24)'
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i]
          n.x += n.vx
          n.y += n.vy
          if (n.x < 0 || n.x > width) n.vx *= -1
          if (n.y < 0 || n.y > height) n.vy *= -1

          ctx.fillStyle = dotColor
          ctx.beginPath()
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
          ctx.fill()

          // Connect nearby nodes softly
          for (let j = i + 1; j < nodes.length; j++) {
            const m = nodes[j]
            const dx = n.x - m.x
            const dy = n.y - m.y
            const dist = Math.hypot(dx, dy)
            if (dist < 145) {
              const alpha = (1 - dist / 145) * (isDark ? 0.14 : 0.08)
              ctx.strokeStyle = isDark ? `rgba(96, 165, 250, ${alpha})` : `rgba(59, 130, 246, ${alpha})`
              ctx.lineWidth = 0.8
              ctx.beginPath()
              ctx.moveTo(n.x, n.y)
              ctx.lineTo(m.x, m.y)
              ctx.stroke()
            }
          }

          // Connect cursor to nearby nodes
          const mdx = n.x - currentMouse.x
          const mdy = n.y - currentMouse.y
          const mDist = Math.hypot(mdx, mdy)
          if (mDist < 170) {
            const alpha = (1 - mDist / 170) * (isDark ? 0.26 : 0.16)
            ctx.strokeStyle = isDark ? `rgba(167, 139, 250, ${alpha})` : `rgba(99, 102, 241, ${alpha})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(n.x, n.y)
            ctx.lineTo(currentMouse.x, currentMouse.y)
            ctx.stroke()
          }
        }
      }

      // Click shockwave ripples
      for (let r = ripples.length - 1; r >= 0; r--) {
        const ripple = ripples[r]
        ctx.beginPath()
        ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2)
        ctx.strokeStyle = isDark
          ? `rgba(96, 165, 250, ${ripple.alpha})`
          : `rgba(59, 130, 246, ${ripple.alpha})`
        ctx.lineWidth = 1.4
        ctx.stroke()
        ripple.radius += 3.2
        ripple.alpha -= 0.0065
        if (ripple.alpha <= 0 || ripple.radius >= ripple.maxRadius) {
          ripples.splice(r, 1)
        }
      }

      animationFrameId = requestAnimationFrame(render)
    }

    render()

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handlePointerMove)
      window.removeEventListener('mousedown', handlePointerDown)
      cancelAnimationFrame(animationFrameId)
    }
  }, [isDark])

  return (
    <>
      <div className="bg-grid-pattern" aria-hidden="true" />
      <canvas ref={canvasRef} className="interactive-canvas" aria-hidden="true" />
      <div className="ambient-background" aria-hidden="true">
        <div className="ambient-glow glow-1" />
        <div className="ambient-glow glow-2" />
        <div className="ambient-glow glow-3" />
      </div>
    </>
  )
}
