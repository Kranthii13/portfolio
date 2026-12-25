import { useEffect, useRef, useState } from 'react'
import { SpotlightCard } from './SpotlightCard'

const CONSOLE_TABS = [
  {
    id: 'rag',
    label: 'RAG Pipeline',
    icon: 'fa-solid fa-brain',
    accent: 'var(--tab-rag)',
    endpoint: 'POST /v1/agents/query',
    latency: '142 ms',
    status: 'Verified • 0 Hallucinations',
    nodes: [
      { title: 'User NLQ', sub: 'Stream Input', icon: 'fa-solid fa-comment-dots' },
      { title: 'Vector Search', sub: 'Cosine Top-K', icon: 'fa-solid fa-circle-nodes' },
      { title: 'LangChain', sub: 'Agent Planner', icon: 'fa-solid fa-link' },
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
    id: 'lakehouse',
    label: 'Lakehouse',
    icon: 'fa-solid fa-cubes',
    accent: 'var(--tab-lake)',
    endpoint: 'TRINO / iceberg.prod',
    latency: '0.68 s',
    status: 'Federated • Partition Pruned',
    nodes: [
      { title: 'Ingestion', sub: 'ETL Batch', icon: 'fa-solid fa-file-import' },
      { title: 'Iceberg', sub: 'ACID Snapshots', icon: 'fa-solid fa-layer-group' },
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
    id: 'microservices',
    label: 'Microservices',
    icon: 'fa-solid fa-server',
    accent: 'var(--tab-mesh)',
    endpoint: 'GATEWAY / mesh-health',
    latency: '99.9%',
    status: 'Healthy • 5/5 Services Up',
    nodes: [
      { title: 'API Gateway', sub: 'JWT + Rate Limit', icon: 'fa-solid fa-shield-halved' },
      { title: 'FastAPI AI', sub: 'Async Workers', icon: 'fa-brands fa-python' },
      { title: 'Ledger Svc', sub: 'Double-Entry', icon: 'fa-solid fa-scale-balanced' },
      { title: 'WS Hub', sub: 'Push Events', icon: 'fa-solid fa-satellite-dish' }
    ],
    code: `[OK] api-gateway     uptime=99.98%  p95=18ms
[OK] ai-service      uptime=99.94%  p95=142ms
[OK] user-service    uptime=99.99%  p95=12ms
[OK] finance-ledger  uptime=100.0%  drift=$0.00`
  }
]

export function Hero({ onOpenPalette }) {
  const [activeTab, setActiveTab] = useState('rag')
  const heroRef = useRef(null)
  const consoleWrapRef = useRef(null)

  const currentTab = CONSOLE_TABS.find((t) => t.id === activeTab) || CONSOLE_TABS[0]

  // Auto-cycle softly unless hovered
  const isPausedRef = useRef(false)
  useEffect(() => {
    const timer = setInterval(() => {
      if (isPausedRef.current) return
      setActiveTab((prev) => {
        const idx = CONSOLE_TABS.findIndex((t) => t.id === prev)
        return CONSOLE_TABS[(idx + 1) % CONSOLE_TABS.length].id
      })
    }, 5200)
    return () => clearInterval(timer)
  }, [])

  // Gentle scroll parallax depth on the hero console
  useEffect(() => {
    const onScroll = () => {
      const el = consoleWrapRef.current
      if (!el) return
      const y = Math.min(window.scrollY, 500)
      const shift = y * 0.06
      const scale = 1 - y * 0.00018
      el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section id="home" className="hero-section" ref={heroRef}>
      <div className="container hero-grid">
        <div className="hero-intro">
          <div className="hero-badge hero-reveal" style={{ '--d': '0ms' }}>
            <span className="status-beacon">
              <span className="beacon-ping"></span>
              <span className="beacon-core"></span>
            </span>
            <span>Software Engineer I @ GrowthAxl • Open to Impactful Roles</span>
          </div>

          <h1 className="hero-headline hero-reveal" style={{ '--d': '90ms' }}>
            Kranthi Bachali
            <span className="hero-headline-sub">
              Crafting <span className="aurora-text">intelligent systems</span> &amp; fluid web interfaces.
            </span>
          </h1>

          <p className="hero-description hero-reveal" style={{ '--d': '180ms' }}>
            I architect end-to-end RAG pipelines, sub-second Trino &amp; Apache Iceberg lakehouses,
            high-concurrency FastAPI microservices, and polished React experiences that feel effortless.
          </p>

          <div className="hero-cta-row hero-reveal" style={{ '--d': '260ms' }}>
            <a href="#projects" className="btn-primary-glow">
              <span>Explore Systems</span>
              <i className="fa-solid fa-arrow-right btn-arrow"></i>
            </a>
            <a
              href="https://github.com/Kranthii13"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glass"
            >
              <i className="fa-brands fa-github"></i>
              <span>GitHub</span>
            </a>
            <a
              href="https://linkedin.com/in/kranthi-bachali13"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glass"
            >
              <i className="fa-brands fa-linkedin"></i>
              <span>LinkedIn</span>
            </a>
            <button type="button" className="btn-ghost-cmd" onClick={onOpenPalette}>
              <span>Quick Jump</span>
              <kbd>⌘K</kbd>
            </button>
          </div>

          <div className="hero-proof-strip hero-reveal" style={{ '--d': '340ms' }}>
            <div className="proof-item">
              <span className="proof-val">99.9%</span>
              <span className="proof-lbl">API Uptime</span>
            </div>
            <span className="proof-sep" aria-hidden="true" />
            <div className="proof-item">
              <span className="proof-val">&lt; 1.0s</span>
              <span className="proof-lbl">Lakehouse SQL</span>
            </div>
            <span className="proof-sep" aria-hidden="true" />
            <div className="proof-item">
              <span className="proof-val">8+</span>
              <span className="proof-lbl">Shipped Systems</span>
            </div>
            <span className="proof-sep" aria-hidden="true" />
            <div className="proof-item">
              <span className="proof-val">AI + UI</span>
              <span className="proof-lbl">Full-Stack Craft</span>
            </div>
          </div>
        </div>

        {/* Interactive Live Architecture Console */}
        <div
          className="hero-console-wrap hero-reveal"
          style={{ '--d': '220ms' }}
          ref={consoleWrapRef}
          onMouseEnter={() => { isPausedRef.current = true }}
          onMouseLeave={() => { isPausedRef.current = false }}
        >
          <SpotlightCard
            className="hero-console-card"
            accent={currentTab.accent}
            enableTilt
            maxTilt={3.5}
          >
            <div className="console-chrome">
              <div className="window-dots">
                <span className="dot red"></span>
                <span className="dot yellow"></span>
                <span className="dot green"></span>
              </div>
              <div className="console-endpoint">
                <i className="fa-solid fa-lock"></i>
                <span>{currentTab.endpoint}</span>
              </div>
              <div className="console-live-pill">
                <span className="pulse-live"></span>
                <span>{currentTab.latency}</span>
              </div>
            </div>

            {/* Interactive Tab Switcher */}
            <div className="console-tabs" role="tablist" aria-label="Architecture showcase">
              {CONSOLE_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  className={`console-tab ${activeTab === tab.id ? 'active' : ''}`}
                  style={{ '--tab-accent': tab.accent }}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <i className={tab.icon}></i>
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Live Pipeline Flow Nodes */}
            <div className="console-body" key={currentTab.id}>
              <div className="pipeline-nodes">
                {currentTab.nodes.map((node, i) => (
                  <div className="pipeline-step" key={node.title}>
                    <div
                      className="pipeline-node"
                      style={{
                        '--node-accent': currentTab.accent,
                        animationDelay: `${i * 75}ms`
                      }}
                    >
                      <div className="pn-icon">
                        <i className={node.icon}></i>
                      </div>
                      <span className="pn-title">{node.title}</span>
                      <span className="pn-sub">{node.sub}</span>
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
                    <span>Live Telemetry Trace</span>
                  </span>
                  <span className="code-status-ok">{currentTab.status}</span>
                </div>
                <pre className="console-code"><code>{currentTab.code}</code></pre>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  )
}
