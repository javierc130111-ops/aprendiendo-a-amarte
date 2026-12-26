import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ExternalLink, Play, Pause, Disc3, Music2, Volume2 } from 'lucide-react'
import { MIXTAPE, SITE_INFO } from '../data/content'

function getSpotifyEmbedUrl(playlistUrl) {
  try {
    const match = playlistUrl.match(/open\.spotify\.com\/playlist\/([a-zA-Z0-9]+)/)
    if (match?.[1]) {
      return `https://open.spotify.com/embed/playlist/${match[1]}?utm_source=generator&theme=0`
    }
  } catch {
    // Fallback abajo
  }
  return ''
}

export default function MixtapeDrawer({ isOpen, onClose, activeRealm }) {
  const [selectedId, setSelectedId] = useState(MIXTAPE[0]?.id)
  const [isSpinning, setIsSpinning] = useState(false)
  const [showPlayer, setShowPlayer] = useState(false)
  const embedUrl = getSpotifyEmbedUrl(SITE_INFO.playlistUrl)

  // Sugiere automáticamente la pista de la sección actual al abrir
  useEffect(() => {
    if (isOpen) {
      const match = MIXTAPE.find((t) => t.realm === activeRealm)
      if (match) setSelectedId(match.id)
    }
  }, [isOpen, activeRealm])

  useEffect(() => {
    if (!isOpen) return
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen, onClose])

  const selectedTrack = MIXTAPE.find((t) => t.id === selectedId) || MIXTAPE[0]

  const handleTogglePlayback = () => {
    setIsSpinning((prev) => {
      const next = !prev
      if (next && embedUrl) setShowPlayer(true)
      return next
    })
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Nuestra mixtape"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="fixed right-0 top-0 bottom-0 z-50 flex w-full max-w-md flex-col border-l border-white/12 bg-[#0b0b10]/95 backdrop-blur-2xl shadow-2xl"
          >
            {/* Cabecera */}
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-realm-accent">
                  {SITE_INFO.editionLabel}
                </p>
                <h2 className="font-serif text-2xl italic text-realm-text">{SITE_INFO.playlistName}</h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 text-realm-muted transition-colors hover:border-white/30 hover:text-realm-text"
                aria-label="Cerrar mixtape"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Casete visual interactivo */}
            <div className="px-6 pt-6 pb-4">
              <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-gradient-to-br from-[#17161e] to-[#0f0f14] p-5">
                <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-realm-muted">
                    TAPE · {selectedTrack.mood}
                  </span>
                  <span className="font-mono text-[10px] text-realm-accent">{selectedTrack.duration}</span>
                </div>

                {/* Carretes giratorios */}
                <div className="my-5 flex items-center justify-center gap-6 rounded-xl border border-white/8 bg-black/45 px-5 py-4">
                  <motion.div
                    animate={isSpinning ? { rotate: 360 } : { rotate: 0 }}
                    transition={isSpinning ? { duration: 4, repeat: Infinity, ease: 'linear' } : { duration: 0.4 }}
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/[0.04]"
                  >
                    <Disc3 className="h-7 w-7 text-realm-accent" />
                  </motion.div>

                  <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      animate={isSpinning ? { x: ['-100%', '100%'] } : { x: '-35%' }}
                      transition={isSpinning ? { duration: 3.2, repeat: Infinity, ease: 'linear' } : { duration: 0.5 }}
                      className="h-full w-1/2 rounded-full"
                      style={{ background: 'linear-gradient(90deg, transparent, var(--realm-accent), transparent)' }}
                    />
                  </div>

                  <motion.div
                    animate={isSpinning ? { rotate: 360 } : { rotate: 0 }}
                    transition={isSpinning ? { duration: 4, repeat: Infinity, ease: 'linear' } : { duration: 0.4 }}
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/[0.04]"
                  >
                    <Disc3 className="h-7 w-7 text-realm-accent2" />
                  </motion.div>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium text-realm-text">{selectedTrack.title}</p>
                    <p className="text-xs text-realm-muted">{selectedTrack.artist}</p>
                    <p className="mt-2 text-xs leading-relaxed text-realm-text/75 italic">
                      “{selectedTrack.note}”
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleTogglePlayback}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-realm-accent text-[#0b0b10] transition-transform hover:scale-105 active:scale-95"
                    aria-label={isSpinning ? 'Pausar cinta' : 'Activar reproductor de Spotify'}
                  >
                    {isSpinning ? <Pause className="h-4 w-4 fill-current" /> : <Play className="h-4 w-4 fill-current ml-0.5" />}
                  </button>
                </div>

                {/* Reproductor real de Spotify integrado */}
                <AnimatePresence initial={false}>
                  {showPlayer && embedUrl && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-4 space-y-2 border-t border-white/10 pt-3">
                        <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.14em] text-realm-muted">
                          <span className="inline-flex items-center gap-1.5 text-realm-accent">
                            <Volume2 className="h-3 w-3" />
                            Audio vía Spotify
                          </span>
                          <button
                            type="button"
                            onClick={() => setShowPlayer(false)}
                            className="hover:text-realm-text"
                          >
                            Ocultar
                          </button>
                        </div>
                        <iframe
                          title={SITE_INFO.playlistName}
                          src={embedUrl}
                          width="100%"
                          height="152"
                          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                          loading="lazy"
                          className="rounded-xl border border-white/10 bg-black/40"
                        />
                        <p className="text-[11px] leading-snug text-realm-muted">
                          Dale play dentro del cuadro de Spotify (o abre la playlist abajo para escucharla completa).
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {!showPlayer && embedUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      setShowPlayer(true)
                      setIsSpinning(true)
                    }}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-realm-accent/35 bg-realm-accent/10 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-realm-text transition-colors hover:bg-realm-accent/20"
                  >
                    <Volume2 className="h-3.5 w-3.5 text-realm-accent" />
                    Mostrar reproductor de Spotify aquí
                  </button>
                )}
              </div>
            </div>

            {/* Lista de canciones */}
            <div className="flex-1 overflow-y-auto px-6 pb-4 space-y-2">
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-realm-muted">
                Lista de pistas · {MIXTAPE.length} canciones
              </p>
              {MIXTAPE.map((track) => {
                const isSelected = track.id === selectedTrack.id
                return (
                  <div
                    key={track.id}
                    className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 transition-all ${
                      isSelected
                        ? 'border-realm-accent/45 bg-realm-accent/10'
                        : 'border-white/8 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedId(track.id)
                        setIsSpinning(true)
                        if (embedUrl) setShowPlayer(true)
                      }}
                      className="flex min-w-0 flex-1 items-center gap-3 text-left"
                    >
                      <Music2 className={`h-4 w-4 shrink-0 ${isSelected ? 'text-realm-accent' : 'text-realm-muted'}`} />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-realm-text">{track.title}</p>
                        <p className="truncate text-xs text-realm-muted">{track.artist}</p>
                      </div>
                    </button>
                    <a
                      href={track.url || SITE_INFO.playlistUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Abrir ${track.title} en Spotify`}
                      className="flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 px-2 py-1 font-mono text-[10px] text-realm-muted transition-colors hover:border-realm-accent/45 hover:text-realm-text"
                    >
                      <span>{track.duration}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                )
              })}
            </div>

            {/* Botón externo a la playlist */}
            <div className="border-t border-white/10 p-6">
              <a
                href={SITE_INFO.playlistUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-realm-text px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#09090d] transition-transform hover:scale-[1.01] active:scale-[0.98]"
              >
                Abrir playlist completa
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <p className="mt-2.5 text-center text-[11px] text-realm-muted">
                Se abre en Spotify para escucharla juntos.
              </p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
