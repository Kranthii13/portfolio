import { useCallback, useEffect, useRef, useState } from 'react'
import './App.css'

import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { CommandPalette } from './components/CommandPalette'
import { InteractiveBackground } from './components/InteractiveBackground'
import { WelcomePortal } from './components/WelcomePortal'
import { PageSkeleton, triggerThemeWipe } from './components/MotionPrimitives'

import { HomePage } from './pages/HomePage'
import { WorkPage } from './pages/WorkPage'
import { ExperiencePage } from './pages/ExperiencePage'
import { CapabilitiesPage } from './pages/CapabilitiesPage'
import { ContactPage } from './pages/ContactPage'

import { AnimeExplorableWorld } from './components/AnimeExplorableWorld'
import { projects } from './data/portfolioData'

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
  const [showPortal, setShowPortal] = useState(() => {
    const h = window.location.hash.replace(/^#/, '')
    return !h || h === '/'
  })
  const [pendingRoute, setPendingRoute] = useState(null)
  const [transitioning, setTransitioning] = useState(false)
  const [targetProjectId, setTargetProjectId] = useState(null)
  const [isDomainMode, setIsDomainMode] = useState(false)
  const [isPaletteOpen, setIsPaletteOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const handoffTimerRef = useRef(null)
  const internalNavRef = useRef(false)

  // Default to rich dark mode (matches the polished earlier aesthetic)
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
  }, [isDark])

  const handleToggleThemeWipe = useCallback((originEl) => {
    triggerThemeWipe(originEl, !isDark, setIsDark)
  }, [isDark])

  const showToast = useCallback((msg) => {
    setToast(msg)
    setTimeout(() => setToast(null), 2200)
  }, [])

  const handleCopyEmail = useCallback(() => {
    navigator.clipboard?.writeText('kranthikumarss28@gmail.com')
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
    }, 260)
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
    setShowPortal(true)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  if (isDomainMode) {
    return <AnimeExplorableWorld onExit={() => setIsDomainMode(false)} />
  }

  return (
    <div className={`app-shell ${isDark ? 'dark-theme' : 'light-theme'}`}>
      <InteractiveBackground isDark={isDark} />

      {showPortal ? (
        <WelcomePortal
          isDark={isDark}
          onToggleThemeWipe={handleToggleThemeWipe}
          onChoose={handlePortalChoose}
          onOpenPalette={() => setIsPaletteOpen(true)}
        />
      ) : (
        <>
          <Header
            route={route}
            navigate={navigate}
            isDark={isDark}
            onToggleThemeWipe={handleToggleThemeWipe}
            onEnterDomain={() => setIsDomainMode(true)}
            onOpenPalette={() => setIsPaletteOpen(true)}
            onCopyEmail={handleCopyEmail}
            onOpenPortal={openPortal}
          />

          <main className="app-main">
            {transitioning ? (
              <PageSkeleton variant={getSkeletonVariant(pendingRoute || route)} />
            ) : (
              <>
                {route === '/' && (
                  <HomePage
                    navigate={navigate}
                    onEnterDomain={() => setIsDomainMode(true)}
                    onOpenPalette={() => setIsPaletteOpen(true)}
                  />
                )}
                {route === '/work' && (
                  <WorkPage initialProjectId={targetProjectId} onCopy={showToast} />
                )}
                {route === '/experience' && <ExperiencePage navigate={navigate} />}
                {route === '/capabilities' && <CapabilitiesPage navigate={navigate} />}
                {route === '/contact' && <ContactPage onCopy={showToast} />}
              </>
            )}
          </main>

          <Footer navigate={navigate} onEnterDomain={() => setIsDomainMode(true)} />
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
