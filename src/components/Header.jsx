import { useEffect, useState } from 'react'
import {
  GlidingTabs,
  MagneticButton,
  ToggleSquash
} from './MotionPrimitives'
import { ThemePicker } from './ThemePicker'

const NAV_ROUTES = [
  { value: '/', label: 'Overview' },
  { value: '/work', label: 'Projects' },
  { value: '/experience', label: 'Experience' },
  { value: '/capabilities', label: 'Skills' },
  { value: '/contact', label: 'Contact' }
]

export function Header({
  route,
  navigate,
  isDark,
  theme,
  gridCols = 3,
  onChangeGridCols,
  onSelectTheme,
  onToggleThemeWipe,
  onEnterDomain,
  onOpenPortal,
  onOpenPalette
}) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 16)
      const h = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(h > 0 ? Math.min(y / h, 1) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [route])

  return (
    <>
      <div
        className="scroll-progress-bar"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />

      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="site-header-inner">
          {/* Left: Brand logo navigates straight to Overview */}
          <div className="header-left-group">
            <button
              type="button"
              className="site-logo"
              onClick={() => navigate('/')}
              title="Portfolio Overview"
            >
              <span className="brand-monogram">KB</span>
              <span className="logo-text">Kranthi Bachali</span>
            </button>
          </div>

          {/* Center: Clean Gliding Route Tabs */}
          <div className="desktop-nav">
            <GlidingTabs
              items={NAV_ROUTES}
              value={route}
              onChange={(path) => navigate(path)}
              size="sm"
              ariaLabel="Primary navigation"
            />
          </div>

          {/* Right: Global Search + Color Palette + Dark/Light Mode + Resume CTA */}
          <div className="header-utils">
            <button
              type="button"
              className="util-cmd-btn"
              onClick={onOpenPalette}
              title="Global Search (Ctrl+K / ⌘K)"
              aria-label="Open global search"
            >
              <i className="fa-solid fa-magnifying-glass"></i>
              <span className="cmd-btn-label">Search</span>
              <kbd>⌘K</kbd>
            </button>

            <ThemePicker
              theme={theme}
              onSelect={onSelectTheme}
              gridCols={gridCols}
              onChangeGridCols={onChangeGridCols}
            />

            <ToggleSquash
              checked={isDark}
              onToggle={onToggleThemeWipe}
              ariaLabel={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            />

            <MagneticButton
              as="a"
              href="/Kranthi_Bachali_Resume.pdf"
              download="Kranthi_Bachali_Resume.pdf"
              className="header-cta"
              strength={0.22}
              title="Download Resume (PDF)"
            >
              <i className="fa-solid fa-file-arrow-down"></i>
              <span>Resume</span>
            </MagneticButton>

            {/* Mobile Origin Menu */}
            <div className="mobile-menu-anchor">
              <button
                type="button"
                className={`mobile-menu-btn ${mobileOpen ? 'open' : ''}`}
                onClick={() => setMobileOpen((o) => !o)}
                aria-label="Toggle navigation menu"
                aria-expanded={mobileOpen}
              >
                <span />
                <span />
              </button>

              <div
                className={`mobile-origin-sheet ${mobileOpen ? 'open' : ''}`}
                role="menu"
                aria-hidden={!mobileOpen}
              >
                <button
                  type="button"
                  className="mobile-sheet-link"
                  onClick={() => {
                    onOpenPalette?.()
                    setMobileOpen(false)
                  }}
                >
                  <span>Global Search</span>
                  <i className="fa-solid fa-magnifying-glass"></i>
                </button>
                <button
                  type="button"
                  className="mobile-sheet-link"
                  onClick={() => {
                    onOpenPortal()
                    setMobileOpen(false)
                  }}
                >
                  <span>← Welcome Home</span>
                  <i className="fa-solid fa-house"></i>
                </button>
                <div className="mobile-sheet-divider" />
                {NAV_ROUTES.map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    className={`mobile-sheet-link ${route === item.value ? 'active' : ''}`}
                    onClick={() => {
                      navigate(item.value)
                      setMobileOpen(false)
                    }}
                  >
                    <span>{item.label}</span>
                    <i className="fa-solid fa-arrow-right"></i>
                  </button>
                ))}
                <div className="mobile-sheet-divider" />
                <button
                  type="button"
                  className="mobile-sheet-link"
                  onClick={() => {
                    onEnterDomain()
                    setMobileOpen(false)
                  }}
                >
                  <span>Domain World</span>
                  <i className="fa-solid fa-infinity"></i>
                </button>
                <a
                  href="/Kranthi_Bachali_Resume.pdf"
                  download="Kranthi_Bachali_Resume.pdf"
                  className="mobile-sheet-link"
                  onClick={() => setMobileOpen(false)}
                >
                  <span>Download Resume</span>
                  <i className="fa-solid fa-file-arrow-down"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  )
}
