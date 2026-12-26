import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, RotateCw, Shuffle, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react'
import { REASONS } from '../data/content'

const STORAGE_KEY = 'aaa_favorite_reasons'

export default function ReasonDeck({ compact = false }) {
  const [index, setIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [direction, setDirection] = useState(1)
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites))
    } catch {
      // Ignora errores de almacenamiento en modo privado
    }
  }, [favorites])

  const current = REASONS[index]
  const isFav = favorites.includes(current.id)

  const goTo = (nextIdx, dir = 1) => {
    setDirection(dir)
    setIsFlipped(false)
    setIndex((nextIdx + REASONS.length) % REASONS.length)
  }

  const drawRandom = () => {
    if (REASONS.length <= 1) return
    let next = Math.floor(Math.random() * REASONS.length)
    while (next === index) {
      next = Math.floor(Math.random() * REASONS.length)
    }
    goTo(next, 1)
  }

  const toggleFavorite = (e) => {
    e.stopPropagation()
    setFavorites((prev) =>
      prev.includes(current.id) ? prev.filter((id) => id !== current.id) : [...prev, current.id]
    )
  }

  return (
    <div className="w-full">
      {/* Encabezado discreto del mazo */}
      <div className="mb-4 flex items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-2">
          <Sparkles className="h-3.5 w-3.5 text-realm-accent" />
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-realm-muted">
            Mazo · Razones por las que te amo
          </span>
        </div>
        <span className="font-mono text-[11px] text-realm-muted">
          {String(index + 1).padStart(2, '0')} / {String(REASONS.length).padStart(2, '0')}
        </span>
      </div>

      {/* Pila de cartas con efecto de profundidad */}
      <div className={`relative mx-auto w-full ${compact ? 'max-w-md' : 'max-w-lg'} perspective-1200`}>
        {/* Cartas fantasma detrás para simular mazo real */}
        <div
          aria-hidden="true"
          className="absolute inset-0 translate-y-3 scale-[0.94] -rotate-2 rounded-3xl border border-white/8 bg-[#121218]/80 transition-transform duration-500"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 translate-y-1.5 scale-[0.97] rotate-1 rounded-3xl border border-white/10 bg-[#15151d]/90 transition-transform duration-500"
        />

        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current.id}
            custom={direction}
            initial={{ opacity: 0, x: direction * 36, rotate: direction * 2.5, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, x: direction * -36, rotate: direction * -2.5, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="relative"
          >
            {/* Contenedor con giro 3D */}
            <motion.button
              type="button"
              onClick={() => setIsFlipped((f) => !f)}
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              className="group relative block h-[270px] sm:h-[290px] w-full cursor-pointer text-left preserve-3d focus:outline-none"
              aria-label={isFlipped ? 'Ver frente de la tarjeta' : 'Voltear tarjeta para leer más'}
            >
              {/* Cara frontal */}
              <div className="backface-hidden absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#17161e] via-[#111117] to-[#0b0b10] p-6 sm:p-7 shadow-2xl shadow-black/50">
                <div
                  className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full opacity-25 blur-3xl transition-opacity duration-500 group-hover:opacity-40"
                  style={{ background: 'var(--realm-accent)' }}
                />

                <div className="relative flex items-center justify-between">
                  <span className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-realm-accent">
                    {current.tag}
                  </span>
                  <span
                    onClick={toggleFavorite}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') toggleFavorite(e)
                    }}
                    aria-label={isFav ? 'Quitar de favoritas' : 'Guardar como favorita'}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-black/25 transition-colors hover:border-realm-accent/50"
                  >
                    <Heart
                      className={`h-4 w-4 transition-all ${
                        isFav ? 'fill-realm-accent text-realm-accent scale-110' : 'text-realm-muted'
                      }`}
                    />
                  </span>
                </div>

                <div className="relative my-auto py-3">
                  <p className="font-serif text-[1.7rem] sm:text-[2rem] leading-[1.15] tracking-tight text-realm-text">
                    {current.front}
                  </p>
                </div>

                <div className="relative flex items-center justify-between border-t border-white/8 pt-3.5 text-[11px] text-realm-muted">
                  <span className="font-mono uppercase tracking-[0.14em]">Razón #{current.id.replace('r', '')}</span>
                  <span className="inline-flex items-center gap-1.5 text-realm-text/75 transition-transform group-hover:translate-x-0.5">
                    <RotateCw className="h-3.5 w-3.5 text-realm-accent" />
                    Toca para girar
                  </span>
                </div>
              </div>

              {/* Cara trasera (nota íntima) */}
              <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl border border-realm-accent/35 bg-gradient-to-br from-[#1f1620] via-[#131117] to-[#0c0c12] p-6 sm:p-7 shadow-2xl shadow-black/60">
                <div
                  className="pointer-events-none absolute -bottom-16 -left-12 h-44 w-44 rounded-full opacity-25 blur-3xl"
                  style={{ background: 'var(--realm-accent-2)' }}
                />

                <div className="relative flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-realm-accent2">
                    Nota escondida
                  </span>
                  <span className="font-mono text-[10px] text-realm-muted">{current.tag}</span>
                </div>

                <div className="relative my-auto">
                  <p className="font-hand text-[1.7rem] sm:text-[1.9rem] leading-[1.22] text-realm-text">
                    “{current.back}”
                  </p>
                </div>

                <div className="relative flex items-center justify-between border-t border-white/10 pt-3.5 text-[11px] text-realm-muted">
                  <span>{isFav ? 'Guardada en tus favoritas' : 'Puedes marcarla con corazón'}</span>
                  <span className="inline-flex items-center gap-1.5 text-realm-accent">
                    <RotateCw className="h-3.5 w-3.5" />
                    Volver
                  </span>
                </div>
              </div>
            </motion.button>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controles del mazo */}
      <div className="mx-auto mt-6 flex max-w-md items-center justify-center gap-2.5">
        <button
          type="button"
          onClick={() => goTo(index - 1, -1)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-realm-text/80 transition-all hover:border-white/30 hover:bg-white/[0.07] active:scale-95"
          aria-label="Razón anterior"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={drawRandom}
          className="inline-flex h-10 items-center gap-2 rounded-full border border-realm-accent/40 bg-realm-accent/12 px-5 text-xs font-medium tracking-wide text-realm-text transition-all hover:bg-realm-accent/22 active:scale-95"
        >
          <Shuffle className="h-3.5 w-3.5 text-realm-accent" />
          Sacar otra razón
        </button>

        <button
          type="button"
          onClick={() => goTo(index + 1, 1)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-realm-text/80 transition-all hover:border-white/30 hover:bg-white/[0.07] active:scale-95"
          aria-label="Siguiente razón"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {favorites.length > 0 && (
        <p className="mt-3 text-center font-mono text-[10px] tracking-wider text-realm-muted">
          ♥ {favorites.length} {favorites.length === 1 ? 'razón guardada' : 'razones guardadas'} en este dispositivo
        </p>
      )}
    </div>
  )
}
