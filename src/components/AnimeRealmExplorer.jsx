import { useState, useEffect } from 'react'

export function AnimeRealmExplorer({ realms }) {
  const [selectedRealm, setSelectedRealm] = useState(realms[0])
  const [isExpanding, setIsExpanding] = useState(false)
  const [activeAbility, setActiveAbility] = useState(0)
  const [soundFeedback, setSoundFeedback] = useState(null)

  const handleDomainExpansion = (realm) => {
    setSelectedRealm(realm)
    setActiveAbility(0)
    setIsExpanding(true)
    setSoundFeedback(`DOMAIN ACTIVATED: ${realm.title.toUpperCase()}`)

    setTimeout(() => {
      setIsExpanding(false)
    }, 1200)
  }

  return (
    <section id="anime-realms" className="section-wrap anime-realm-section">
      <div className="container">
        <div className="section-title-wrap animate-on-scroll">
          <span className="eyebrow anime-eyebrow">
            <i className="fa-solid fa-gamepad"></i> Alternate Dimension &bull; Game Engine
          </span>
          <h2 className="section-heading anime-heading">
            Multiverse Domain & Realm Explorer
          </h2>
          <p className="section-subheading">
            Interactive realm emulator spanning <strong>Jujutsu Kaisen</strong> Domain Expansions, <strong>Solo Leveling</strong> Shadow Monarch extraction, and <strong>One Piece</strong> Gear 5 Awakening.
          </p>
        </div>

        {/* Domain Selection Tabs / Character Summon Bar */}
        <div className="realm-selector-bar animate-on-scroll">
          {realms.map((realm) => (
            <button
              key={realm.id}
              type="button"
              className={`realm-tab-btn ${selectedRealm.id === realm.id ? 'active' : ''}`}
              style={{
                '--tab-color': realm.auraColor,
                '--tab-glow': realm.bgGlow
              }}
              onClick={() => handleDomainExpansion(realm)}
            >
              <i className={realm.universeIcon}></i>
              <div className="realm-tab-text">
                <span className="realm-tab-char">{realm.character}</span>
                <span className="realm-tab-univ">{realm.universe}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Interactive Domain Canvas & Battle Station */}
        <div
          className={`realm-battle-arena apple-card animate-on-scroll ${isExpanding ? 'domain-expanding' : ''}`}
          style={{
            '--arena-color': selectedRealm.auraColor,
            '--arena-glow': selectedRealm.bgGlow
          }}
        >
          {/* Animated Domain Aura Shockwave Overlay */}
          <div className="domain-aura-burst" style={{ background: selectedRealm.gradient }}>
            <div className="domain-ambient-particles"></div>
          </div>

          <div className="arena-inner-grid">
            {/* Left: Domain Details & Lore */}
            <div className="arena-lore-pane">
              <div className="arena-tags">
                <span className="arena-tag universe-tag">
                  <i className={selectedRealm.universeIcon}></i> {selectedRealm.universe}
                </span>
                <span className="arena-tag form-tag">{selectedRealm.form}</span>
              </div>

              <span className="japanese-kanji">{selectedRealm.japanese}</span>
              <h3 className="domain-title">{selectedRealm.title}</h3>
              <div className="character-sub">Wielder: <strong>{selectedRealm.character}</strong></div>

              <p className="domain-desc">{selectedRealm.description}</p>

              {/* Combat Attributes Bar */}
              <div className="combat-stats-block">
                <span className="combat-stats-title">
                  <i className="fa-solid fa-gauge-high"></i> Energy & Power Scaling
                </span>
                <div className="stats-grid">
                  {Object.entries(selectedRealm.stats).map(([stat, val]) => (
                    <div key={stat} className="stat-meter-item">
                      <div className="stat-meter-header">
                        <span>{stat}</span>
                        <span>{val}/100</span>
                      </div>
                      <div className="stat-meter-track">
                        <div
                          className="stat-meter-fill"
                          style={{
                            width: `${val}%`,
                            background: selectedRealm.auraColor
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Signature Techniques & Ability Trigger Console */}
            <div className="arena-abilities-pane">
              <div className="abilities-header">
                <h4>
                  <i className="fa-solid fa-bolt-lightning"></i> Signature Techniques
                </h4>
                <span className="tactical-badge">Click to trigger spell</span>
              </div>

              <div className="abilities-interactive-list">
                {selectedRealm.abilities.map((ability, idx) => (
                  <button
                    key={ability.name}
                    type="button"
                    className={`ability-card ${activeAbility === idx ? 'active-ability' : ''}`}
                    onClick={() => setActiveAbility(idx)}
                  >
                    <div className="ability-top">
                      <span className="ability-index">0{idx + 1}</span>
                      <span className="ability-name">{ability.name}</span>
                      <i className="fa-solid fa-crosshairs ability-target-icon"></i>
                    </div>
                    <p className="ability-detail">{ability.desc}</p>
                  </button>
                ))}
              </div>

              {/* Action Cast Button */}
              <button
                type="button"
                className="domain-cast-btn"
                style={{ background: selectedRealm.auraColor }}
                onClick={() => handleDomainExpansion(selectedRealm)}
              >
                <i className="fa-solid fa-wand-magic-sparkles"></i>
                Expand Domain: {selectedRealm.character}
              </button>

              {soundFeedback && (
                <div className="cast-feedback-toast">
                  <span className="pulse-dot"></span> {soundFeedback}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
