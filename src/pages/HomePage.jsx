import { useEffect, useRef, useState } from 'react'
import {
  DragLift,
  GlidingTabs,
  MagneticButton,
  TextDecode,
  VelocityTilt
} from '../components/MotionPrimitives'
import { ProjectVisual } from '../components/ProjectVisual'
import {
  experiences,
  keyImpactMetrics,
  projects,
  recruiterHighlights
} from '../data/portfolioData'

const CONSOLE_TABS = [
  {
    value: 'rag',
    label: 'RAG Pipeline',
    icon: 'fa-solid fa-brain',
    accent: '#3b82f6',
    endpoint: 'POST /v1/agents/query',
    latency: '142 ms',
    status: 'Verified • 0 Hallucinations',
    nodes: [
      { title: 'User NLQ', sub: 'Stream Input', icon: 'fa-solid fa-comment-dots' },
      { title: 'Vector Index', sub: 'Cosine Top-K', icon: 'fa-solid fa-circle-nodes' },
      { title: 'LangChain', sub: 'Agent Plan', icon: 'fa-solid fa-link' },
      { title: 'Trino SQL', sub: 'Verified Exec', icon: 'fa-solid fa-database' }
    ],
    code: `{
  "query": "Q4 cohort retention by region",
  "pipeline": "langchain-rag-v3",
  "sources": ["iceberg.analytics.orders"],
  "confidence": 0.984,
  "exec_ms": 142
}`
  },
  {
    value: 'lakehouse',
    label: 'Lakehouse',
    icon: 'fa-solid fa-cubes',
    accent: '#06b6d4',
    endpoint: 'TRINO / iceberg.prod',
    latency: '0.68 s',
    status: 'Federated • Partition Pruned',
    nodes: [
      { title: 'Ingestion', sub: 'ETL Batch', icon: 'fa-solid fa-file-import' },
      { title: 'Iceberg', sub: 'ACID Table', icon: 'fa-solid fa-layer-group' },
      { title: 'Trino', sub: 'MPP Engine', icon: 'fa-solid fa-gauge-high' },
      { title: 'Next.js UI', sub: 'Live Stream', icon: 'fa-solid fa-chart-line' }
    ],
    code: `SELECT region, ROUND(AVG(latency_ms), 1) AS p50
FROM iceberg.telemetry.api_events
WHERE dt >= current_date - interval '7' day
GROUP BY 1 ORDER BY p50 ASC;
-- 18.4M rows scanned in 0.68s`
  },
  {
    value: 'microservices',
    label: 'Microservices',
    icon: 'fa-solid fa-server',
    accent: '#6366f1',
    endpoint: 'GATEWAY / mesh-health',
    latency: '99.9%',
    status: 'Healthy • 5/5 Services Up',
    nodes: [
      { title: 'API Gateway', sub: 'JWT + RL', icon: 'fa-solid fa-shield-halved' },
      { title: 'FastAPI AI', sub: 'Async Pool', icon: 'fa-brands fa-python' },
      { title: 'Ledger Svc', sub: 'Double-Entry', icon: 'fa-solid fa-scale-balanced' },
      { title: 'WS Hub', sub: 'Push Events', icon: 'fa-solid fa-satellite-dish' }
    ],
    code: `[OK] api-gateway     uptime=99.98%  p95=18ms
[OK] ai-service      uptime=99.94%  p95=142ms
[OK] user-service    uptime=99.99%  p95=12ms
[OK] finance-ledger  uptime=100.0%  drift=$0.00`
  }
]

export function HomePage({ navigate, onEnterDomain, onOpenPalette }) {
  const [activeTab, setActiveTab] = useState('rag')
  const [featuredOrder, setFeaturedOrder] = useState(() => projects.slice(0, 3))
  const pausedRef = useRef(false)
  const exp = experiences[0]

  const currentTab = CONSOLE_TABS.find((t) => t.value === activeTab) || CONSOLE_TABS[0]

  useEffect(() => {
    const id = setInterval(() => {
      if (pausedRef.current) return
      setActiveTab((prev) => {
        const idx = CONSOLE_TABS.findIndex((t) => t.value === prev)
        return CONSOLE_TABS[(idx + 1) % CONSOLE_TABS.length].value
      })
    }, 5200)
    return () => clearInterval(id)
  }, [])

  const handleReorderFeatured = (fromId, toId) => {
    setFeaturedOrder((prev) => {
      const next = [...prev]
      const fromIdx = next.findIndex((p) => p.id === fromId)
      const toIdx = next.findIndex((p) => p.id === toId)
      if (fromIdx === -1 || toIdx === -1) return prev
      const [moved] = next.splice(fromIdx, 1)
      next.splice(toIdx, 0, moved)
      return next
    })
  }

  return (
    <div className="page-enter">
      {/* Full-Width Split Hero with Interactive Architecture Console */}
      <section className="hero-band">
        <div className="hero-split-full">
          <div className="hero-intro-col">
            <div className="hero-pill-badge">
              <span className="status-beacon">
                <span className="beacon-ping" />
                <span className="beacon-core" />
              </span>
              <TextDecode text="SOFTWARE ENGINEER I • GROWTHAXL" speed={22} delay={120} />
            </div>

            <h1 className="hero-headline-rich">
              Kranthi Bachali
              <span className="hero-subline">
                Crafting <span className="aurora-text"><TextDecode text="intelligent systems" speed={30} delay={200} /></span> &amp; fluid interfaces.
              </span>
            </h1>

            <p className="hero-desc-rich">
              I architect end-to-end RAG pipelines, sub-second Trino &amp; Apache Iceberg lakehouses,
              high-concurrency FastAPI microservices, and tactile React experiences built for speed and delight.
            </p>

            <div className="hero-cta-row">
              <MagneticButton className="btn-primary-glow" onClick={() => navigate('/work')}>
                <span>Explore Systems</span>
                <i className="fa-solid fa-arrow-right"></i>
              </MagneticButton>
              <MagneticButton className="btn-glass" onClick={() => navigate('/contact')}>
                <span>Start a Conversation</span>
              </MagneticButton>
              <MagneticButton className="btn-quiet-cmd" onClick={onOpenPalette}>
                <i className="fa-solid fa-terminal"></i>
                <span>Quick Jump</span>
                <kbd>⌘K</kbd>
              </MagneticButton>
            </div>

            <div className="hero-quick-stats">
              <div className="hqs-item">
                <span className="hqs-val">99.9%</span>
                <span className="hqs-lbl">API Uptime</span>
              </div>
              <span className="hqs-sep" />
              <div className="hqs-item">
                <span className="hqs-val">&lt; 1.0s</span>
                <span className="hqs-lbl">Lakehouse SQL</span>
              </div>
              <span className="hqs-sep" />
              <div className="hqs-item">
                <span className="hqs-val">8+</span>
                <span className="hqs-lbl">Shipped Repos</span>
              </div>
              <span className="hqs-sep" />
              <div className="hqs-item">
                <span className="hqs-val">AI + UI</span>
                <span className="hqs-lbl">Full Stack</span>
              </div>
            </div>
          </div>

          {/* Interactive Architecture Console */}
          <div
            className="hero-console-col"
            onMouseEnter={() => { pausedRef.current = true }}
            onMouseLeave={() => { pausedRef.current = false }}
          >
            <VelocityTilt className="console-card" accent={currentTab.accent} maxDeg={4.5}>
              <div className="console-chrome">
                <div className="window-dots">
                  <span className="dot red" />
                  <span className="dot yellow" />
                  <span className="dot green" />
                </div>
                <div className="console-endpoint">
                  <i className="fa-solid fa-lock"></i>
                  <TextDecode key={currentTab.value} text={currentTab.endpoint} speed={18} replayOnHover={false} />
                </div>
                <div className="console-live-pill">
                  <span className="pulse-live" />
                  <span>{currentTab.latency}</span>
                </div>
              </div>

              <div className="console-tab-row">
                <GlidingTabs
                  items={CONSOLE_TABS}
                  value={activeTab}
                  onChange={setActiveTab}
                  size="sm"
                  ariaLabel="Architecture mode"
                />
              </div>

              <div className="console-body" key={currentTab.value}>
                <div className="pipeline-nodes">
                  {currentTab.nodes.map((n, i) => (
                    <div key={n.title} className="pipeline-step">
                      <div className="pipeline-node" style={{ '--node-accent': currentTab.accent, animationDelay: `${i * 70}ms` }}>
                        <div className="pn-icon">
                          <i className={n.icon}></i>
                        </div>
                        <span className="pn-title">{n.title}</span>
                        <span className="pn-sub">{n.sub}</span>
                      </div>
                      {i < currentTab.nodes.length - 1 && (
                        <div className="pipeline-connector" aria-hidden="true">
                          <span className="connector-pulse" style={{ background: currentTab.accent }} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="console-code-box">
                  <div className="code-box-head">
                    <span className="code-dot-row">
                      <span style={{ background: currentTab.accent }} />
                      <span>Telemetry Trace</span>
                    </span>
                    <span className="code-status-ok">{currentTab.status}</span>
                  </div>
                  <pre className="console-code"><code>{currentTab.code}</code></pre>
                </div>
              </div>
            </VelocityTilt>
          </div>
        </div>
      </section>

      {/* Full-Width Metrics Bento */}
      <section className="band">
        <div className="bento-metrics-full">
          {keyImpactMetrics.map((m) => (
            <VelocityTilt key={m.label} className="metric-glass-card" accent={m.accent} maxDeg={5}>
              <div className="mg-top">
                <span className="mg-num" style={{ color: m.accent }}>{m.metric}</span>
                <span className="mg-dot" style={{ background: m.accent, boxShadow: `0 0 12px ${m.accent}` }} />
              </div>
              <span className="mg-label">{m.label}</span>
              <p className="mg-detail">{m.detail}</p>
            </VelocityTilt>
          ))}
        </div>
      </section>

      {/* Featured Draggable Systems Preview */}
      <section className="band">
        <div className="band-header-row">
          <div>
            <span className="eyebrow">
              <TextDecode text="01 / SELECTED SYSTEMS" speed={22} />
            </span>
            <h2 className="band-title-rich">Featured Architecture</h2>
            <p className="band-sub-hint">
              <i className="fa-solid fa-hand"></i> Drag cards to lift &amp; reorder — click to inspect specs.
            </p>
          </div>
          <MagneticButton className="btn-glass" onClick={() => navigate('/work')}>
            <span>View All {projects.length} Systems</span>
            <i className="fa-solid fa-arrow-right"></i>
          </MagneticButton>
        </div>

        <div className="featured-drag-grid">
          {featuredOrder.map((proj) => (
            <DragLift
              key={proj.id}
              dragId={proj.id}
              accent={proj.accent}
              className="project-glass-card"
              onReorder={handleReorderFeatured}
              onClick={() => navigate('/work', { projectId: proj.id })}
            >
              <div className="project-banner" style={{ background: proj.gradient }}>
                <div className="project-banner-noise" aria-hidden="true" />
                <ProjectVisual type={proj.visualType} />
                <div className="banner-top-row">
                  <span className="banner-badge">{proj.badge}</span>
                  <span className="banner-grip" title="Drag to reorder">
                    <i className="fa-solid fa-grip-vertical"></i>
                  </span>
                </div>
              </div>
              <div className="project-body">
                <span className="project-tag" style={{ color: proj.accent }}>{proj.tag}</span>
                <h3 className="project-title">{proj.shortTitle}</h3>
                <p className="project-desc">{proj.description}</p>
                <div className="project-footer">
                  <span className="mono-dim">{proj.tech.slice(0, 3).join(' · ')}</span>
                  <span className="inspect-link" style={{ color: proj.accent }}>
                    Inspect <i className="fa-solid fa-arrow-right"></i>
                  </span>
                </div>
              </div>
            </DragLift>
          ))}
        </div>
      </section>

      {/* Experience & Highlights Split */}
      <section className="band">
        <div className="split-rich-grid">
          <VelocityTilt className="role-spotlight-card" accent="#3b82f6" maxDeg={3.5}>
            <span className="eyebrow">02 / CURRENT ROLE</span>
            <h2 className="band-title-rich">{exp.role}</h2>
            <p className="role-company-line">
              <i className="fa-solid fa-building"></i> {exp.company} • {exp.period} • {exp.location}
            </p>
            <p className="role-summary">{exp.summary}</p>
            <div className="role-cta-row">
              <MagneticButton className="btn-primary-glow" onClick={() => navigate('/experience')}>
                <span>Deep-Dive Experience</span>
                <i className="fa-solid fa-arrow-right"></i>
              </MagneticButton>
              <MagneticButton className="btn-glass" onClick={() => navigate('/capabilities')}>
                <span>Stack &amp; Credentials</span>
              </MagneticButton>
            </div>
          </VelocityTilt>

          <div className="highlights-2x2">
            {recruiterHighlights.map((h) => (
              <VelocityTilt key={h.title} className="highlight-glass-card" accent={h.accent} maxDeg={5}>
                <div className="bh-icon" style={{ color: h.accent, background: `${h.accent}1f` }}>
                  <i className={h.icon}></i>
                </div>
                <span className="bh-title">{h.title}</span>
                <span className="bh-val">{h.val}</span>
                <span className="bh-sub">{h.sub}</span>
              </VelocityTilt>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Band */}
      <section className="band cta-band-rich">
        <div className="cta-aurora-card">
          <div className="cta-aurora-mesh" aria-hidden="true" />
          <div className="cta-aurora-content">
            <span className="eyebrow">03 / NEXT STEP</span>
            <h2 className="cta-rich-title">
              Ready to build something <span className="aurora-text">unforgettable</span>?
            </h2>
            <div className="cta-row-center">
              <MagneticButton className="btn-primary-glow" onClick={() => navigate('/contact')}>
                <span>Get in Touch</span>
                <i className="fa-solid fa-arrow-right"></i>
              </MagneticButton>
              <MagneticButton className="btn-glass" onClick={onEnterDomain}>
                <i className="fa-solid fa-infinity"></i>
                <span>Enter Domain World</span>
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
