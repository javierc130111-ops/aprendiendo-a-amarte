import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { REALMS, SITE_INFO } from './data/content'
import AmbientCanvas from './components/AmbientCanvas'
import NavigationDock from './components/NavigationDock'
import MixtapeDrawer from './components/MixtapeDrawer'
import GatitoCompanion from './components/GatitoCompanion'
import HomeSanctuary from './components/realms/HomeSanctuary'
import DoubtsRealm from './components/realms/DoubtsRealm'
import TruceRealm from './components/realms/TruceRealm'
import HappyRealm from './components/realms/HappyRealm'
import CalmRealm from './components/realms/CalmRealm'

const SAVED_LETTERS_KEY = 'aaa_saved_letters'
const VALID_REALMS = new Set(REALMS.map((r) => r.id))

function getInitialRealm() {
  try {
    const hash = window.location.hash.replace('#', '').trim()
    if (VALID_REALMS.has(hash)) return hash
  } catch {
    // Fallback al santuario
  }
  return 'home'
}

export default function App() {
  const [activeRealm, setActiveRealm] = useState(getInitialRealm)
  const [isMixtapeOpen, setIsMixtapeOpen] = useState(false)
  const [savedLetters, setSavedLetters] = useState(() => {
    try {
      const saved = localStorage.getItem(SAVED_LETTERS_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  // Sincroniza tema CSS en el <html> para que fondo, bordes y acentos muten fluidamente
  useEffect(() => {
    document.documentElement.setAttribute('data-realm', activeRealm)
    const realmMeta = REALMS.find((r) => r.id === activeRealm)
    if (realmMeta) {
      document.title =
        activeRealm === 'home' ? SITE_INFO.title : `${realmMeta.navLabel} · ${SITE_INFO.title}`
    }
  }, [activeRealm])

  // Permite usar los botones Atrás/Adelante del navegador en GitHub Pages sin router extra
  useEffect(() => {
    const onHashChange = () => {
      const next = window.location.hash.replace('#', '').trim()
      setActiveRealm(VALID_REALMS.has(next) ? next : 'home')
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_LETTERS_KEY, JSON.stringify(savedLetters))
    } catch {
      // Ignora errores de almacenamiento
    }
  }, [savedLetters])

  const handleSelectRealm = useCallback((realmId) => {
    const safeId = VALID_REALMS.has(realmId) ? realmId : 'home'
    setActiveRealm(safeId)
    try {
      const targetHash = safeId === 'home' ? '' : `#${safeId}`
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', safeId === 'home' ? window.location.pathname + window.location.search : `#${safeId}`)
      }
    } catch {
      // Ignora si el entorno bloquea pushState
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const handleToggleSaveLetter = useCallback((letterId) => {
    setSavedLetters((prev) =>
      prev.includes(letterId) ? prev.filter((id) => id !== letterId) : [...prev, letterId]
    )
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full overflow-x-clip text-realm-text">
        {/* Fondo atmosférico reactivo al universo emocional */}
        <AmbientCanvas activeRealm={activeRealm} />

        {/* Navegación flotante (escritorio + dock inferior móvil) */}
        <NavigationDock
          activeRealm={activeRealm}
          onSelectRealm={handleSelectRealm}
          onToggleMixtape={() => setIsMixtapeOpen((v) => !v)}
          isMixtapeOpen={isMixtapeOpen}
        />

        {/* Contenido principal */}
        <main className="relative z-10 mx-auto max-w-6xl px-5 pt-24 pb-32 sm:px-8 sm:pt-28 md:pb-20">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeRealm}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {activeRealm === 'home' && (
                <HomeSanctuary
                  onSelectRealm={handleSelectRealm}
                  onOpenMixtape={() => setIsMixtapeOpen(true)}
                />
              )}

              {activeRealm === 'dudas' && (
                <DoubtsRealm
                  savedLetters={savedLetters}
                  onToggleSave={handleToggleSaveLetter}
                  onBackHome={() => handleSelectRealm('home')}
                />
              )}

              {activeRealm === 'tregua' && (
                <TruceRealm
                  savedLetters={savedLetters}
                  onToggleSave={handleToggleSaveLetter}
                  onBackHome={() => handleSelectRealm('home')}
                />
              )}

              {activeRealm === 'felices' && (
                <HappyRealm onBackHome={() => handleSelectRealm('home')} />
              )}

              {activeRealm === 'calma' && (
                <CalmRealm onBackHome={() => handleSelectRealm('home')} />
              )}
            </motion.div>
          </AnimatePresence>

          {/* Pie de página sutil */}
          <footer className="mt-24 flex flex-col items-center justify-between gap-3 border-t border-white/8 pt-8 text-center sm:flex-row sm:text-left">
            <div className="flex items-center gap-2 text-xs text-realm-muted">
              <Heart className="h-3.5 w-3.5 fill-realm-accent/80 text-realm-accent" />
              <span>
                <strong className="font-serif italic text-base font-normal text-realm-text">
                  {SITE_INFO.title}
                </strong>{' '}
                · {SITE_INFO.footerNote}
              </span>
            </div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-realm-muted/75">
              Para {SITE_INFO.forName} · De {SITE_INFO.fromName}
            </p>
          </footer>
        </main>

        {/* Compañero decorativo fijo fuera de las vistas (no bloquea clics ni el dock móvil) */}
        <GatitoCompanion className="bottom-24 left-2 md:bottom-4 md:left-4" />

        {/* Cajón lateral de Mixtape */}
        <MixtapeDrawer
          isOpen={isMixtapeOpen}
          onClose={() => setIsMixtapeOpen(false)}
          activeRealm={activeRealm}
        />
      </div>
    </MotionConfig>
  )
}
