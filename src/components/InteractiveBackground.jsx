import { useEffect, useRef } from 'react'

const THEME_RGB = {
  midnight: ['59, 130, 246', '139, 92, 246'],
  gold: ['212, 175, 99', '161, 130, 72'],
  emerald: ['16, 185, 129', '20, 184, 166'],
  crimson: ['225, 29, 72', '244, 63, 94'],
  pearl: ['37, 99, 235', '99, 102, 241']
}

export function InteractiveBackground({ isDark, theme = 'midnight' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    const ctx = canvas.getContext('2d', { alpha: true })
    let rafId
    let lastDraw = 0
    let width = window.innerWidth
    let height = window.innerHeight
    const [rgb1, rgb2] = THEME_RGB[theme] || THEME_RGB.midnight

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      // Keep canvas at 1x CSS pixels for crisp soft glow with 4x less GPU fill-rate
      canvas.width = width
      canvas.height = height
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
    }
    resize()
    window.addEventListener('resize', resize, { passive: true })

    const count = Math.min(Math.floor((width * height) / 75000), 18)
    const nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: 1.3 + Math.random() * 1.2
    }))

    const target = { x: width * 0.5, y: height * 0.28 }
    const curr = { x: width * 0.5, y: height * 0.28 }
    const onMove = (e) => { target.x = e.clientX; target.y = e.clientY }
    window.addEventListener('mousemove', onMove, { passive: true })

    const render = (now) => {
      rafId = requestAnimationFrame(render)
      // Pause when tab is backgrounded and cap at ~30fps so foreground UI stays silky smooth
      if (document.hidden || now - lastDraw < 32) return
      lastDraw = now

      ctx.clearRect(0, 0, width, height)
      curr.x += (target.x - curr.x) * 0.14
      curr.y += (target.y - curr.y) * 0.14

      const grad = ctx.createRadialGradient(curr.x, curr.y, 0, curr.x, curr.y, 360)
      grad.addColorStop(0, `rgba(${rgb1}, ${isDark ? 0.12 : 0.08})`)
      grad.addColorStop(0.55, `rgba(${rgb2}, ${isDark ? 0.045 : 0.025})`)
      grad.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = grad
      ctx.beginPath()
      ctx.arc(curr.x, curr.y, 360, 0, Math.PI * 2)
      ctx.fill()

      ctx.fillStyle = `rgba(${rgb1}, ${isDark ? 0.3 : 0.2})`
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i]
        n.x += n.vx; n.y += n.vy
        if (n.x < 0 || n.x > width) n.vx *= -1
        if (n.y < 0 || n.y > height) n.vy *= -1
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2); ctx.fill()

        const dist = Math.hypot(n.x - curr.x, n.y - curr.y)
        if (dist < 155) {
          ctx.strokeStyle = `rgba(${rgb2}, ${(1 - dist / 155) * (isDark ? 0.26 : 0.15)})`
          ctx.lineWidth = 0.9
          ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(curr.x, curr.y); ctx.stroke()
        }
      }
    }

    rafId = requestAnimationFrame(render)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
    }
  }, [isDark, theme])

  return (
    <>
      <div className="bg-grid-pattern" aria-hidden="true" />
      <canvas ref={canvasRef} className="interactive-canvas" aria-hidden="true" />
      <div className="ambient-background" aria-hidden="true">
        <div className="ambient-glow glow-1" />
        <div className="ambient-glow glow-2" />
      </div>
    </>
  )
}
