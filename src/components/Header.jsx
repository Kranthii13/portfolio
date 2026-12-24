import { useEffect, useState } from 'react'
import {
  GlidingTabs,
  MagneticButton,
  OriginMenu,
  ToggleSquash
} from './MotionPrimitives'

const NAV_ROUTES = [
  { value: '/', label: 'Overview' },
  { value: '/work', label: 'Work' },
  { value: '/experience', label: 'Experience' },
  { value: '/capabilities', label: 'Capabilities' },
  { value: '/contact', label: 'Contact' }
]

export function Header({
  route,
  navigate,
  isDark,
  onToggleThemeWipe,
  onEnterDomain,
  onOpenPalette,
  onCopyEmail,
  onOpenPortal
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

  const quickMenuItems = [
    {
      id: 'portal',
      icon: 'fa-solid fa-compass',
      label: 'Welcome Gateway',
      meta: 'Choose destination',
      onClick: onOpenPortal
    },
    {
      id: 'cmd',
      icon: 'fa-solid fa-terminal',
      label: 'Command Palette',
      meta: 'Ctrl / ⌘ + K',
      onClick: onOpenPalette
    },
    {
      id: 'copy-email',
      icon: 'fa-regular fa-copy',
      label: 'Copy Email Address',
      meta: 'kranthikumarss28@gmail.com',
      onClick: onCopyEmail
    },
    {
      id: 'github',
      icon: 'fa-brands fa-github',
      label: 'GitHub Profile',
      meta: '@Kranthii13',
      onClick: () => window.open('https://github.com/Kranthii13', '_blank', 'noopener,noreferrer')
    },
    {
      id: 'linkedin',
      icon: 'fa-brands fa-linkedin',
      label: 'LinkedIn',
      meta: 'kranthi-bachali13',
      onClick: () => window.open('https://linkedin.com/in/kranthi-bachali13', '_blank', 'noopener,noreferrer')
    },
    {
      id: 'domain',
      icon: 'fa-solid fa-infinity',
      label: 'Domain Expansion',
      meta: 'Interactive World',
      onClick: onEnterDomain
    }
  ]

  return (
    <>
      <div
        className="scroll-progress-bar"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />

      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="site-header-inner">
          <button
            type="button"
            className="site-logo"
            onClick={() => navigate('/')}
          >
            <span className="brand-monogram">KB</span>
            <span className="logo-text">Kranthi Bachali</span>
          </button>

          <div className="desktop-nav">
            <GlidingTabs
              items={NAV_ROUTES}
              value={route}
              onChange={(path) => navigate(path)}
              size="sm"
              ariaLabel="Primary navigation"
            />
          </div>

          <div className="header-utils">
            <button
              type="button"
              className="util-cmd-btn"
              onClick={onOpenPalette}
              aria-label="Open command palette"
              title="Command Palette (Ctrl/⌘ + K)"
            >
              <i className="fa-solid fa-magnifying-glass"></i>
              <kbd>⌘K</kbd>
            </button>

            <button
              type="button"
              className="nav-domain-pill"
              onClick={onEnterDomain}
              title="Launch Domain Expansion World"
            >
              <span className="domain-pulse-dot" />
              <i className="fa-solid fa-infinity"></i>
              <span>Domain</span>
            </button>

            <OriginMenu
              align="right"
              trigger={
                <span className="origin-dots-trigger" title="Quick Actions">
                  <i className="fa-solid fa-ellipsis"></i>
                </span>
              }
              items={quickMenuItems}
            />

            <ToggleSquash
              checked={isDark}
              onToggle={onToggleThemeWipe}
              ariaLabel={`Switch to ${isDark ? 'light' : 'dark'} theme`}
            />

            <MagneticButton
              className="header-cta"
              strength={0.25}
              onClick={() => navigate('/contact')}
            >
              <span>Let&apos;s Talk</span>
              <i className="fa-solid fa-arrow-up-right-from-square"></i>
            </MagneticButton>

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
                  <span>Domain Expansion</span>
                  <i className="fa-solid fa-infinity"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  )
}
