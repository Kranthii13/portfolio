import { useRef } from 'react'

/**
 * SpotlightCard — high-craft interactive glass surface with:
 * - Zero-rerender CSS-variable cursor-tracking spotlight border & sheen
 * - Optional subtle 3D perspective tilt + specular glare
 */
export function SpotlightCard({
  children,
  className = '',
  accent = 'var(--accent-blue)',
  enableTilt = false,
  maxTilt = 5,
  style = {},
  onClick,
  as: Tag = 'div',
  ...rest
}) {
  const cardRef = useRef(null)
  const rafRef = useRef(null)

  const handleMouseMove = (e) => {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const px = x / rect.width
    const py = y / rect.height

    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(() => {
      el.style.setProperty('--mx', `${x}px`)
      el.style.setProperty('--my', `${y}px`)
      el.style.setProperty('--spot-opacity', '1')

      if (enableTilt) {
        const rotateY = (px - 0.5) * maxTilt * 2
        const rotateX = (0.5 - py) * maxTilt * 2
        el.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`
      }
    })
  }

  const handleMouseLeave = () => {
    const el = cardRef.current
    if (!el) return
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    el.style.setProperty('--spot-opacity', '0')
    if (enableTilt) {
      el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)'
    }
  }

  return (
    <Tag
      ref={cardRef}
      className={`spotlight-card ${enableTilt ? 'tilt-enabled' : ''} ${className}`}
      style={{ '--card-accent': accent, ...style }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      {...rest}
    >
      <div className="spotlight-border" aria-hidden="true" />
      <div className="spotlight-sheen" aria-hidden="true" />
      <div className="spotlight-content">{children}</div>
    </Tag>
  )
}
