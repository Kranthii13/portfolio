/**
 * ProjectVisual — crisp animated architectural schematic rendered inside luminous gradient banners.
 */
export function ProjectVisual({ type }) {
  switch (type) {
    case 'neural':
      return (
        <svg viewBox="0 0 360 150" className="pv-svg" aria-hidden="true">
          <g stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" fill="none">
            <path d="M55,40 C110,40 120,75 180,75" />
            <path d="M55,75 L180,75" />
            <path d="M55,110 C110,110 120,75 180,75" />
            <path d="M180,75 C235,75 245,42 305,42" />
            <path d="M180,75 C235,75 245,108 305,108" />
          </g>
          <circle r="3.5" fill="#fff">
            <animateMotion dur="2.6s" repeatCount="indefinite" path="M55,40 C110,40 120,75 180,75 C235,75 245,42 305,42" />
          </circle>
          <circle r="3" fill="#fff" opacity="0.85">
            <animateMotion dur="3.1s" repeatCount="indefinite" path="M55,110 C110,110 120,75 180,75 C235,75 245,108 305,108" />
          </circle>
          <rect x="34" y="28" width="42" height="24" rx="7" fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.55)" />
          <text x="55" y="44" textAnchor="middle" fill="#fff" fontSize="9" fontFamily="Inter, sans-serif">NLQ</text>
          <rect x="34" y="63" width="42" height="24" rx="7" fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.55)" />
          <text x="55" y="79" textAnchor="middle" fill="#fff" fontSize="9" fontFamily="Inter, sans-serif">VEC</text>
          <rect x="34" y="98" width="42" height="24" rx="7" fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.55)" />
          <text x="55" y="114" textAnchor="middle" fill="#fff" fontSize="9" fontFamily="Inter, sans-serif">CTX</text>
          <circle cx="180" cy="75" r="24" fill="rgba(255,255,255,0.24)" stroke="#fff" strokeWidth="1.5" />
          <circle cx="180" cy="75" r="32" fill="none" stroke="rgba(255,255,255,0.32)" className="pv-ring-expand" />
          <text x="180" y="78" textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="600" fontFamily="Inter, sans-serif">RAG</text>
          <rect x="282" y="30" width="46" height="24" rx="7" fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.6)" />
          <text x="305" y="46" textAnchor="middle" fill="#fff" fontSize="9" fontFamily="Inter, sans-serif">SQL</text>
          <rect x="282" y="96" width="46" height="24" rx="7" fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.6)" />
          <text x="305" y="112" textAnchor="middle" fill="#fff" fontSize="9" fontFamily="Inter, sans-serif">LLM</text>
        </svg>
      )

    case 'dispatch':
      return (
        <svg viewBox="0 0 360 150" className="pv-svg" aria-hidden="true">
          <circle cx="180" cy="78" r="18" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="1.2" className="pv-radar-ring r1" />
          <circle cx="180" cy="78" r="38" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1" className="pv-radar-ring r2" />
          <circle cx="180" cy="78" r="58" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" strokeDasharray="4 5" />
          <path d="M180,78 L112,50 M180,78 L254,48 M180,78 L242,114 M180,78 L118,112" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="180" cy="78" r="7.5" fill="#fff" />
          <circle cx="112" cy="50" r="4.5" fill="#fff" />
          <circle cx="254" cy="48" r="4.5" fill="#fff" />
          <circle cx="242" cy="114" r="4.5" fill="rgba(255,255,255,0.85)" />
          <circle cx="118" cy="112" r="4.5" fill="rgba(255,255,255,0.85)" />
          <text x="180" y="102" textAnchor="middle" fill="#fff" fontSize="8.5" fontFamily="Inter, sans-serif" fontWeight="600">HOSPITAL HUB</text>
          <text x="112" y="39" textAnchor="middle" fill="rgba(255,255,255,0.9)" fontSize="8" fontFamily="Inter, sans-serif">O- • 1.2km</text>
          <text x="254" y="37" textAnchor="middle" fill="rgba(255,255,255,0.9)" fontSize="8" fontFamily="Inter, sans-serif">A+ • 0.8km</text>
        </svg>
      )

    case 'chart':
      return (
        <svg viewBox="0 0 360 150" className="pv-svg" aria-hidden="true">
          <defs>
            <linearGradient id="cAreaRich" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fff" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#fff" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          {[46, 78, 110, 142, 174, 206, 238, 270, 302].map((x, idx) => {
            const h = [28, 42, 34, 58, 46, 72, 64, 82, 76][idx]
            return <rect key={x} x={x} y={122 - h} width="14" height={h} rx="4" fill="rgba(255,255,255,0.22)" />
          })}
          <path d="M36,108 L80,92 L124,99 L168,70 L212,78 L256,48 L300,56 L328,36 L328,122 L36,122 Z" fill="url(#cAreaRich)" />
          <path d="M36,108 L80,92 L124,99 L168,70 L212,78 L256,48 L300,56 L328,36" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="328" cy="36" r="4.5" fill="#fff" className="pv-blink" />
        </svg>
      )

    case 'gateway':
      return (
        <svg viewBox="0 0 360 150" className="pv-svg" aria-hidden="true">
          <rect x="28" y="60" width="58" height="32" rx="8" fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.6)" />
          <text x="57" y="80" textAnchor="middle" fill="#fff" fontSize="9" fontFamily="Inter, sans-serif">CLIENT</text>
          <path d="M86,76 L142,76" stroke="#fff" strokeWidth="1.5" strokeDasharray="4 4" className="pv-flow-dash" />
          <rect x="142" y="42" width="76" height="68" rx="12" fill="rgba(255,255,255,0.24)" stroke="#fff" strokeWidth="1.5" />
          <text x="180" y="72" textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="600" fontFamily="Inter, sans-serif">GATEWAY</text>
          <text x="180" y="88" textAnchor="middle" fill="rgba(255,255,255,0.88)" fontSize="8" fontFamily="Inter, sans-serif">JWT • RL</text>
          <path d="M218,62 L272,38 M218,76 L272,76 M218,90 L272,114" stroke="#fff" strokeWidth="1.4" strokeDasharray="4 4" className="pv-flow-dash" />
          <rect x="272" y="24" width="60" height="24" rx="6" fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.55)" />
          <text x="302" y="40" textAnchor="middle" fill="#fff" fontSize="8.5" fontFamily="Inter, sans-serif">AUTH</text>
          <rect x="272" y="64" width="60" height="24" rx="6" fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.55)" />
          <text x="302" y="80" textAnchor="middle" fill="#fff" fontSize="8.5" fontFamily="Inter, sans-serif">LEDGER</text>
          <rect x="272" y="104" width="60" height="24" rx="6" fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.55)" />
          <text x="302" y="120" textAnchor="middle" fill="#fff" fontSize="8.5" fontFamily="Inter, sans-serif">AI SVC</text>
        </svg>
      )

    case 'shield':
      return (
        <svg viewBox="0 0 360 150" className="pv-svg" aria-hidden="true">
          <path d="M180,26 L226,44 V78 C226,108 205,126 180,136 C155,126 134,108 134,78 V44 Z" fill="rgba(255,255,255,0.2)" stroke="#fff" strokeWidth="1.6" />
          <path d="M164,80 L175,91 L198,66" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="34" y="42" width="78" height="26" rx="7" fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.5)" />
          <text x="73" y="59" textAnchor="middle" fill="#fff" fontSize="8.5" fontFamily="Inter, sans-serif">ROLE: ADMIN</text>
          <rect x="34" y="84" width="78" height="26" rx="7" fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.5)" />
          <text x="73" y="101" textAnchor="middle" fill="#fff" fontSize="8.5" fontFamily="Inter, sans-serif">BCRYPT HASH</text>
          <rect x="248" y="42" width="78" height="26" rx="7" fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.5)" />
          <text x="287" y="59" textAnchor="middle" fill="#fff" fontSize="8.5" fontFamily="Inter, sans-serif">TOKEN ROT.</text>
          <rect x="248" y="84" width="78" height="26" rx="7" fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.5)" />
          <text x="287" y="101" textAnchor="middle" fill="#fff" fontSize="8.5" fontFamily="Inter, sans-serif">RBAC POLICY</text>
        </svg>
      )

    case 'ledger':
      return (
        <div className="pv-mini-ledger">
          <div className="pv-ledger-row">
            <span className="pv-l-code">TX_9402</span>
            <span>DEBIT • ESCROW</span>
            <span className="pv-l-val">−$4,250.00</span>
          </div>
          <div className="pv-ledger-row">
            <span className="pv-l-code">TX_9402</span>
            <span>CREDIT • SETTLE</span>
            <span className="pv-l-val">+$4,250.00</span>
          </div>
          <div className="pv-ledger-row pv-ledger-balance">
            <span className="pv-l-code">INVARIANT</span>
            <span>Δ BALANCE</span>
            <span className="pv-l-val">$0.00 ✓</span>
          </div>
        </div>
      )

    case 'queue':
      return (
        <svg viewBox="0 0 360 150" className="pv-svg" aria-hidden="true">
          {[42, 86, 130, 174].map((x, idx) => (
            <rect key={x} x={x} y="56" width="34" height="40" rx="8" fill={`rgba(255,255,255,${0.16 + idx * 0.08})`} stroke="rgba(255,255,255,0.7)" className="pv-queue-block" style={{ animationDelay: `${idx * 0.25}s` }} />
          ))}
          <path d="M214,76 L262,48 M214,76 L262,76 M214,76 L262,104" stroke="#fff" strokeWidth="1.4" strokeDasharray="3 3" className="pv-flow-dash" />
          <rect x="262" y="34" width="66" height="24" rx="6" fill="rgba(255,255,255,0.22)" stroke="rgba(255,255,255,0.65)" />
          <text x="295" y="50" textAnchor="middle" fill="#fff" fontSize="8.5" fontFamily="Inter, sans-serif">EMAIL</text>
          <rect x="262" y="64" width="66" height="24" rx="6" fill="rgba(255,255,255,0.22)" stroke="rgba(255,255,255,0.65)" />
          <text x="295" y="80" textAnchor="middle" fill="#fff" fontSize="8.5" fontFamily="Inter, sans-serif">PUSH</text>
          <rect x="262" y="94" width="66" height="24" rx="6" fill="rgba(255,255,255,0.22)" stroke="rgba(255,255,255,0.65)" />
          <text x="295" y="110" textAnchor="middle" fill="#fff" fontSize="8.5" fontFamily="Inter, sans-serif">SOCKET</text>
        </svg>
      )

    case 'etl':
    default:
      return (
        <svg viewBox="0 0 360 150" className="pv-svg" aria-hidden="true">
          <rect x="30" y="42" width="62" height="68" rx="10" fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.55)" />
          <text x="61" y="72" textAnchor="middle" fill="#fff" fontSize="9" fontFamily="Inter, sans-serif">RAW</text>
          <text x="61" y="87" textAnchor="middle" fill="rgba(255,255,255,0.82)" fontSize="7.5" fontFamily="Inter, sans-serif">PDF/DOCS</text>
          <path d="M92,76 L138,76" stroke="#fff" strokeWidth="1.6" strokeDasharray="4 3" className="pv-flow-dash" />
          <rect x="138" y="46" width="84" height="60" rx="12" fill="rgba(255,255,255,0.26)" stroke="#fff" strokeWidth="1.4" />
          <text x="180" y="72" textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="600" fontFamily="Inter, sans-serif">NLP + ETL</text>
          <text x="180" y="88" textAnchor="middle" fill="rgba(255,255,255,0.88)" fontSize="7.5" fontFamily="Inter, sans-serif">PYDANTIC</text>
          <path d="M222,76 L268,76" stroke="#fff" strokeWidth="1.6" strokeDasharray="4 3" className="pv-flow-dash" />
          <ellipse cx="299" cy="54" rx="28" ry="10" fill="rgba(255,255,255,0.22)" stroke="#fff" strokeWidth="1.2" />
          <path d="M271,54 V98 A28,10 0 0,0 327,98 V54" fill="rgba(255,255,255,0.14)" stroke="#fff" strokeWidth="1.2" />
          <text x="299" y="86" textAnchor="middle" fill="#fff" fontSize="8.5" fontFamily="Inter, sans-serif">PGSQL</text>
        </svg>
      )
  }
}
