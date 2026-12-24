import { useEffect, useRef, useState } from 'react'
import { SpotlightCard } from './SpotlightCard'

function AnimatedNumber({ target, decimals = 0, prefix = '', suffix = '', active }) {
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!active) return
    let start = null
    const duration = 1100
    let rafId

    const step = (ts) => {
      if (!start) start = ts
      const p = Math.min((ts - start) / duration, 1)
      // Ease out expo
      const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p)
      setVal(target * eased)
      if (p < 1) rafId = requestAnimationFrame(step)
    }

    rafId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafId)
  }, [active, target])

  return (
    <span>
      {prefix}
      {active ? val.toFixed(decimals) : (0).toFixed(decimals)}
      {suffix}
    </span>
  )
}

function MiniSparkline({ data, accent }) {
  const width = 110
  const height = 34
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1
  const pts = data.map((d, i) => {
    const x = (i / (data.length - 1)) * width
    const y = height - 4 - ((d - min) / range) * (height - 10)
    return `${x.toFixed(1)},${y.toFixed(1)}`
  })
  const path = `M ${pts.join(' L ')}`
  const area = `${path} L ${width},${height} L 0,${height} Z`
  const gradId = `spark-${accent.replace('#', '')}`

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="metric-sparkline" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={accent} stopOpacity="0.32" />
          <stop offset="100%" stopColor={accent} stopOpacity="0.0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${gradId})`} />
      <path d={path} fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function RecruiterOverview({ highlights, metrics }) {
  const sectionRef = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          obs.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="snapshot" className="section-wrap snapshot-section" ref={sectionRef}>
      <div className="container">
        <div className="section-title-wrap animate-on-scroll">
          <span className="eyebrow">
            <i className="fa-solid fa-wand-magic-sparkles"></i> At A Glance
          </span>
          <h2 className="section-heading">Recruiter &amp; Engineering Snapshot</h2>
          <p className="section-subheading">
            Verified production impact, live availability, and core stack distilled for quick evaluation.
          </p>
        </div>

        {/* Highlights Bento Row */}
        <div className="bento-highlights animate-on-scroll">
          {highlights.map((item, idx) => (
            <SpotlightCard
              key={idx}
              className="bento-highlight-card"
              accent={item.accent}
            >
              <div className="bh-top">
                <div className="bh-icon" style={{ color: item.accent, background: `${item.accent}18` }}>
                  <i className={item.icon}></i>
                </div>
                {item.live && (
                  <span className="bh-live-tag">
                    <span className="pulse-live"></span> Active
                  </span>
                )}
              </div>
              <span className="bh-title">{item.title}</span>
              <span className="bh-val">{item.val}</span>
              <span className="bh-sub">{item.sub}</span>
            </SpotlightCard>
          ))}
        </div>

        {/* Impact Metrics Bento Row */}
        <div className="bento-metrics animate-on-scroll delay-1">
          {metrics.map((m, idx) => (
            <SpotlightCard
              key={idx}
              className={`bento-metric-card ${idx === 0 ? 'metric-featured' : ''}`}
              accent={m.accent}
              enableTilt
              maxTilt={3}
            >
              <div className="bm-head">
                <div>
                  <div className="bm-number" style={{ color: m.accent }}>
                    <AnimatedNumber
                      target={m.target}
                      decimals={m.decimals}
                      prefix={m.prefix}
                      suffix={m.suffix}
                      active={inView}
                    />
                  </div>
                  <div className="bm-label">{m.label}</div>
                </div>
                <MiniSparkline data={m.spark} accent={m.accent} />
              </div>
              <p className="bm-detail">{m.detail}</p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  )
}
