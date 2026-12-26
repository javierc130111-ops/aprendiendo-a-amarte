import { motion } from 'framer-motion'
import { Disc3 } from 'lucide-react'
import { REALMS, SITE_INFO } from '../data/content'
import BrandMark from './BrandMark'

export default function NavigationDock({ activeRealm, onSelectRealm, onToggleMixtape, isMixtapeOpen }) {
  return (
    <>
      {/* Barra superior minimalista (Escritorio + marca en móvil) */}
      <header className="fixed top-0 inset-x-0 z-30 px-4 pt-4 sm:px-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          {/* Marca / botón volver al núcleo */}
          <button
            type="button"
            onClick={() => onSelectRealm('home')}
            className="group flex items-center gap-2.5 rounded-full border border-white/10 bg-[#0b0b10]/70 px-3.5 py-2 backdrop-blur-xl transition-colors hover:border-white/25"
            aria-label="Volver a Nosotros"
          >
            <span className="transition-transform duration-300 group-hover:rotate-12" style={{ color: 'var(--realm-accent)' }}>
              <BrandMark realm={activeRealm} className="h-5 w-5" />
            </span>
            <span className="font-serif italic text-lg leading-none tracking-tight text-realm-text">
              {SITE_INFO.title}
            </span>
          </button>

          {/* Navegación flotante central (solo escritorio/tablet) */}
          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-1 rounded-full border border-white/10 bg-[#0b0b10]/70 p-1.5 backdrop-blur-xl shadow-2xl shadow-black/40"
          >
            {REALMS.map((realm) => {
              const isActive = activeRealm === realm.id
              return (
                <button
                  key={realm.id}
                  type="button"
                  onClick={() => onSelectRealm(realm.id)}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors ${
                    isActive ? 'text-realm-text' : 'text-realm-muted hover:text-realm-text/90'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="desktop-nav-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full border border-white/15"
                      style={{
                        background: `linear-gradient(135deg, ${realm.accent}28, ${realm.accent2}12)`,
                      }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <span
                      className="h-1.5 w-1.5 rounded-full transition-transform"
                      style={{
                        backgroundColor: realm.accent,
                        opacity: isActive ? 1 : 0.45,
                        transform: isActive ? 'scale(1.15)' : 'scale(0.9)',
                      }}
                    />
                    {realm.navLabel}
                  </span>
                </button>
              )
            })}
          </nav>

          {/* Botón rápido de Mixtape */}
          <button
            type="button"
            onClick={onToggleMixtape}
            className={`group flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-mono uppercase tracking-wider backdrop-blur-xl transition-all ${
              isMixtapeOpen
                ? 'border-realm-accent/50 bg-realm-accent/15 text-realm-text'
                : 'border-white/10 bg-[#0b0b10]/70 text-realm-muted hover:border-white/25 hover:text-realm-text'
            }`}
            aria-label="Abrir mixtape de canciones"
          >
            <Disc3
              className={`h-4 w-4 transition-transform ${isMixtapeOpen ? 'animate-spin-slow' : 'group-hover:rotate-45'}`}
              style={{ color: 'var(--realm-accent)' }}
            />
            <span className="hidden sm:inline">Mixtape</span>
          </button>
        </div>
      </header>

      {/* Dock inferior flotante estilo móvil (muy cómodo para pulgar) */}
      <nav
        aria-label="Navegación móvil"
        className="fixed bottom-4 inset-x-3 z-30 md:hidden"
        style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      >
        <div className="mx-auto flex max-w-md items-center justify-between gap-1 rounded-2xl border border-white/12 bg-[#0b0b10]/85 p-1.5 backdrop-blur-2xl shadow-2xl shadow-black/60">
          {REALMS.map((realm) => {
            const isActive = activeRealm === realm.id
            return (
              <button
                key={realm.id}
                type="button"
                onClick={() => onSelectRealm(realm.id)}
                className={`relative flex flex-1 flex-col items-center justify-center gap-1 rounded-xl py-2 px-1 transition-colors ${
                  isActive ? 'text-realm-text' : 'text-realm-muted'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-nav-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl border border-white/12"
                    style={{
                      background: `linear-gradient(180deg, ${realm.accent}2a, transparent)`,
                    }}
                  />
                )}
                <span className="relative z-10" style={{ color: isActive ? realm.accent : 'currentColor' }}>
                  <BrandMark realm={realm.id} className="h-[18px] w-[18px]" />
                </span>
                <span className="relative z-10 text-[10px] font-medium tracking-tight leading-none">
                  {realm.shortLabel}
                </span>
              </button>
            )
          })}
        </div>
      </nav>
    </>
  )
}
