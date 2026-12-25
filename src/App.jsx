import { useCallback, useEffect, useRef, useState } from 'react'
import './App.css'

import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { CommandPalette } from './components/CommandPalette'
import { InteractiveBackground } from './components/InteractiveBackground'
import { WelcomePortal } from './components/WelcomePortal'
import { COLOR_THEMES } from './components/ThemePicker'
import { PageSkeleton, triggerThemeWipe } from './components/MotionPrimitives'
import {
  ConnectedProgress,
  ElasticOverscroll,
  spawnParticleBurst
} from './components/InteractionKit'

const THEME_CANVAS = {
  dark: {
    blue: '#0a0b0e',
    midnight: '#111313',
    matte: '#141414',
    black: '#000000',
    gold: '#0d0c0a',
    emerald: '#090e0c',
    crimson: '#100b0d'
  },
  light: {
    blue: '#f5f5f7',
    midnight: '#f2fbfa',
    matte: '#f5f5f5',
    black: '#fafafa',
    gold: '#faf7f0',
    emerald: '#f2fbf7',
    crimson: '#fdf4f6'
  }
}

const JOURNEY_STEPS = [
  { id: '/', label: 'Overview' },
  { id: '/work', label: 'Projects' },
  { id: '/experience', label: 'Experience' },
  { id: '/capabilities', label: 'Skills' },
  { id: '/contact', label: 'Contact' }
]

import { HomePage } from './pages/HomePage'
import { WorkPage } from './pages/WorkPage'
import { ExperiencePage } from './pages/ExperiencePage'
import { CapabilitiesPage } from './pages/CapabilitiesPage'
import { ContactPage } from './pages/ContactPage'

import { AnimeExplorableWorld } from './components/AnimeExplorableWorld'
import { DomainMultiverse } from './components/DomainMultiverse'
import { projects } from './data/portfolioData'
import { SITE_LINKS } from './config/env'

const VALID_ROUTES = ['/', '/work', '/experience', '/capabilities', '/contact']

function parseHashRoute() {
  const raw = window.location.hash.replace(/^#/, '') || '/'
  return VALID_ROUTES.includes(raw) ? raw : '/'
}

function getSkeletonVariant(route) {
  if (route === '/work' || route === '/capabilities') return 'grid'
  if (route === '/contact' || route === '/experience') return 'split'
  return 'default'
}

function App() {
  const [route, setRoute] = useState(parseHashRoute)
  // Land visitors directly on the portfolio instead of blocking behind a gateway.
  // The Interactive Lab / Portal stays accessible via Command Palette or Footer.
  const [showPortal, setShowPortal] = useState(false)
  const [pendingRoute, setPendingRoute] = useState(null)
  const [transitioning, setTransitioning] = useState(false)
  const [targetProjectId, setTargetProjectId] = useState(null)
  const [isDomainMode, setIsDomainMode] = useState(false)
  const [isDomainArena, setIsDomainArena] = useState(false)
  const [isPaletteOpen, setIsPaletteOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const handoffTimerRef = useRef(null)
  const internalNavRef = useRef(false)

  // Live 4-palette color theme + independent dark/light mode (defaults to Sapphire Dark)
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('kb-theme-v3')
      return COLOR_THEMES.some((t) => t.id === saved) ? saved : 'blue'
    } catch { return 'blue' }
  })
  const [isDark, setIsDark] = useState(() => {
    try {
      const savedMode = localStorage.getItem('kb-mode')
      if (savedMode === 'light') return false
      return true
    } catch { return true }
  })
  const [gridCols, setGridCols] = useState(() => {
    try {
      const saved = Number(localStorage.getItem('kb-grid-cols'))
      return saved === 2 ? 2 : 3
    } catch { return 3 }
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('kb-theme-v3', theme)
      localStorage.setItem('kb-mode', isDark ? 'dark' : 'light')
    } catch {}
  }, [isDark, theme])

  useEffect(() => {
    try {
      localStorage.setItem('kb-grid-cols', String(gridCols))
    } catch {}
  }, [gridCols])

  const handleSelectTheme = useCallback((nextId, originEl) => {
    const meta = COLOR_THEMES.find((t) => t.id === nextId) || COLOR_THEMES[0]
    if (nextId === theme) return
    spawnParticleBurst(originEl, {
      count: 14,
      spread: 56,
      color: meta.swatch
    })
    triggerThemeWipe(originEl, isDark, setIsDark, {
      nextTheme: nextId,
      wipeColor: THEME_CANVAS[isDark ? 'dark' : 'light'][nextId] || (isDark ? '#060811' : '#f4f6fa'),
      onApply: () => setTheme(nextId)
    })
  }, [isDark, theme])

  const handleToggleThemeWipe = useCallback((originEl) => {
    const nextDark = !isDark
    spawnParticleBurst(originEl, {
      count: 12,
      spread: 50
    })
    triggerThemeWipe(originEl, nextDark, setIsDark, {
      nextTheme: theme,
      wipeColor: THEME_CANVAS[nextDark ? 'dark' : 'light'][theme] || (nextDark ? '#060811' : '#f4f6fa')
    })
  }, [isDark, theme])

  const showToast = useCallback((msg) => {
    setToast(msg)
    setTimeout(() => setToast(null), 2200)
  }, [])

  const handleCopyEmail = useCallback(() => {
    navigator.clipboard?.writeText(SITE_LINKS.email)
    showToast('Email copied to clipboard')
  }, [showToast])

  const navigate = useCallback((nextPath, options = {}) => {
    const clean = VALID_ROUTES.includes(nextPath) ? nextPath : '/'
    setTargetProjectId(options.projectId || null)
    if (clean === route) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    if (handoffTimerRef.current) clearTimeout(handoffTimerRef.current)
    internalNavRef.current = true
    setPendingRoute(clean)
    setTransitioning(true)
    window.location.hash = clean === '/' ? '' : clean
    window.scrollTo({ top: 0, behavior: 'auto' })
    handoffTimerRef.current = setTimeout(() => {
      setRoute(clean)
      setPendingRoute(null)
      setTransitioning(false)
      internalNavRef.current = false
    }, 150)
  }, [route])

  useEffect(() => {
    const onHash = () => {
      if (internalNavRef.current) return
      const next = parseHashRoute()
      if (next !== route) {
        setPendingRoute(next)
        setTransitioning(true)
        if (handoffTimerRef.current) clearTimeout(handoffTimerRef.current)
        handoffTimerRef.current = setTimeout(() => {
          setRoute(next)
          setPendingRoute(null)
          setTransitioning(false)
        }, 220)
      }
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [route])

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        if (!isDomainMode) setIsPaletteOpen((p) => !p)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isDomainMode])

  const handlePortalChoose = useCallback((choice) => {
    if (choice === 'domain') {
      setShowPortal(false)
      setIsDomainMode(true)
      return
    }
    const target = choice === 'systems' ? '/work' : '/'
    setShowPortal(false)
    setPendingRoute(target)
    setTransitioning(true)
    internalNavRef.current = true
    window.location.hash = target === '/' ? '' : target
    window.scrollTo({ top: 0, behavior: 'auto' })
    if (handoffTimerRef.current) clearTimeout(handoffTimerRef.current)
    handoffTimerRef.current = setTimeout(() => {
      setRoute(target)
      setPendingRoute(null)
      setTransitioning(false)
      internalNavRef.current = false
    }, 280)
  }, [])

  const openPortal = useCallback(() => {
    setIsDomainMode(false)
    setIsDomainArena(false)
    setShowPortal(true)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  if (isDomainArena) {
    return <AnimeExplorableWorld onExit={() => setIsDomainArena(false)} />
  }

  if (isDomainMode) {
    return (
      <DomainMultiverse
        onExitHome={() => {
          setIsDomainMode(false)
          setShowPortal(true)
        }}
        onPlayArena={() => setIsDomainArena(true)}
      />
    )
  }

  return (
    <div className={`app-shell ${isDark ? 'dark-theme' : 'light-theme'}`}>
      <InteractiveBackground isDark={isDark} theme={theme} />

      {showPortal ? (
        <WelcomePortal
          isDark={isDark}
          theme={theme}
          onSelectTheme={handleSelectTheme}
          onToggleThemeWipe={handleToggleThemeWipe}
          onChoose={handlePortalChoose}
        />
      ) : (
        <>
          <Header
            route={route}
            navigate={navigate}
            isDark={isDark}
            theme={theme}
            gridCols={gridCols}
            onChangeGridCols={setGridCols}
            onSelectTheme={handleSelectTheme}
            onToggleThemeWipe={handleToggleThemeWipe}
            onEnterDomain={() => setIsDomainMode(true)}
            onOpenPortal={openPortal}
            onOpenPalette={() => setIsPaletteOpen(true)}
          />

          <ElasticOverscroll>
            <main className="app-main">
              {route !== '/' && (
                <div className="chapter-rail-bar">
                  <ConnectedProgress
                    steps={JOURNEY_STEPS}
                    activeIndex={Math.max(0, JOURNEY_STEPS.findIndex((s) => s.id === (pendingRoute || route)))}
                    onStepClick={(step) => navigate(step.id)}
                    compact
                    ariaLabel="Portfolio journey progress"
                  />
                </div>
              )}

              <div className="route-stage">
                {transitioning ? (
                  <div className="skeleton-handoff-wrap is-leaving">
                    <PageSkeleton variant={getSkeletonVariant(pendingRoute || route)} />
                  </div>
                ) : (
                  <div key={route} className="route-content-morph">
                    {route === '/' && (
                      <HomePage
                        navigate={navigate}
                        gridCols={gridCols}
                        onEnterDomain={() => setIsDomainMode(true)}
                        onOpenPalette={() => setIsPaletteOpen(true)}
                        onCopy={showToast}
                      />
                    )}
                    {route === '/work' && (
                      <WorkPage
                        initialProjectId={targetProjectId}
                        gridCols={gridCols}
                        onCopy={showToast}
                      />
                    )}
                    {route === '/experience' && <ExperiencePage navigate={navigate} />}
                    {route === '/capabilities' && <CapabilitiesPage navigate={navigate} />}
                    {route === '/contact' && <ContactPage onCopy={showToast} />}
                  </div>
                )}
              </div>
            </main>

            <Footer navigate={navigate} onEnterDomain={() => setIsDomainMode(true)} onOpenPortal={openPortal} />
          </ElasticOverscroll>
        </>
      )}

      <CommandPalette
        isOpen={isPaletteOpen}
        onClose={() => setIsPaletteOpen(false)}
        navigate={(path, opts) => {
          setShowPortal(false)
          navigate(path, opts)
        }}
        isDark={isDark}
        onToggleTheme={() => handleToggleThemeWipe(null)}
        onEnterDomain={() => {
          setShowPortal(false)
          setIsDomainMode(true)
        }}
        onOpenPortal={openPortal}
        onCopyEmail={handleCopyEmail}
        projects={projects}
      />

      {toast && (
        <div className="toast-pill" role="status" aria-live="polite">
          <i className="fa-solid fa-circle-check"></i>
          <span>{toast}</span>
        </div>
      )}
    </div>
  )
}

export default App
