import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, MailOpen, Heart, X, Sparkles, CloudRain, Moon, Flame, Feather, Shield } from 'lucide-react'
import { SITE_INFO } from '../data/content'

const MOOD_ICONS = {
  cloud: CloudRain,
  moon: Moon,
  heart: Heart,
  sparkles: Sparkles,
  flame: Flame,
  feather: Feather,
  shield: Shield,
}

export function EnvelopeCard({ letter, variant = 'dudas', isSaved, onOpen }) {
  const Icon = MOOD_ICONS[letter.moodIcon] || Mail
  // "dudas" usa estilo punk romántico en papel y rojo; "tregua" es suave y cálido en amarillo
  const isPunkPaper = variant === 'dudas'

  return (
    <motion.button
      type="button"
      onClick={() => onOpen(letter)}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: 'spring', stiffness: 360, damping: 26 }}
      className={`group relative flex h-full w-full flex-col justify-between overflow-hidden text-left transition-colors ${
        isPunkPaper
          ? 'rounded-sm border border-realm-text/22 bg-realm-surface/95 p-6 hover:border-realm-accent/75'
          : 'rounded-3xl border border-realm-accent/18 bg-realm-surface/90 p-6 hover:border-realm-accent/45'
      }`}
    >
      {/* Solapa superior sutil simulando sobre */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-16 opacity-35 transition-opacity group-hover:opacity-65 ${
          isPunkPaper ? 'border-b border-dashed border-realm-text/20' : ''
        }`}
        style={{
          background: isPunkPaper
            ? 'linear-gradient(180deg, rgb(var(--realm-accent-rgb) / 0.18), transparent)'
            : 'linear-gradient(180deg, rgb(var(--realm-accent-rgb) / 0.14), transparent)',
        }}
      />

      {/* Sello / estampilla */}
      <div className="relative flex items-start justify-between gap-3">
        <span
          className={`inline-block font-mono text-[10px] uppercase tracking-[0.18em] ${
            isPunkPaper
              ? 'border border-realm-accent/60 bg-realm-accent/15 px-2.5 py-1 text-realm-text -rotate-1'
              : 'rounded-full border border-realm-accent/35 bg-realm-accent/12 px-2.5 py-1 text-realm-accent'
          }`}
        >
          {letter.stamp}
        </span>

        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-110 ${
            isPunkPaper
              ? 'rounded-sm border border-realm-text/15 bg-black/45 text-realm-accent'
              : 'rounded-full border border-realm-accent/20 bg-white/[0.04] text-realm-accent'
          }`}
        >
          <Icon className="h-4 w-4" />
        </span>
      </div>

      {/* Título y adelanto */}
      <div className="relative my-6">
        <h3 className="font-serif text-2xl sm:text-[1.65rem] leading-[1.18] tracking-tight text-realm-text">
          {letter.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-realm-muted">{letter.preview}</p>
      </div>

      {/* Pie del sobre */}
      <div className="relative flex items-center justify-between border-t border-white/10 pt-3.5 text-xs">
        <span className="font-mono text-[11px] text-realm-muted/85">{letter.date}</span>
        <span className="inline-flex items-center gap-1.5 font-medium text-realm-text/90">
          {isSaved && <Heart className="h-3.5 w-3.5 fill-realm-accent text-realm-accent" />}
          <span className="inline-flex items-center gap-1 transition-transform group-hover:translate-x-0.5">
            <MailOpen className="h-3.5 w-3.5 text-realm-accent" />
            Abrir carta
          </span>
        </span>
      </div>
    </motion.button>
  )
}

export function LetterModal({ letter, variant = 'dudas', isSaved, onToggleSave, onClose }) {
  const isPunkPaper = variant === 'dudas'

  useEffect(() => {
    if (!letter) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [letter, onClose])

  return (
    <AnimatePresence>
      {letter && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-md"
          />

          <motion.article
            role="dialog"
            aria-modal="true"
            aria-labelledby="letter-modal-title"
            initial={{ opacity: 0, y: 28, scale: 0.94, rotateX: 8 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 310, damping: 28 }}
            className={`relative z-10 flex max-h-[86vh] w-full max-w-xl flex-col overflow-hidden shadow-2xl shadow-black/70 ${
              isPunkPaper
                ? 'rounded-sm border border-realm-text/25 bg-realm-surface paper-texture'
                : 'rounded-3xl border border-realm-accent/25 bg-realm-surface'
            }`}
          >
            {/* Cabecera fija */}
            <div className="flex items-start justify-between gap-4 border-b border-white/10 px-6 py-5 sm:px-8">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-realm-accent">
                  {letter.stamp} · {letter.date}
                </p>
                <h2 id="letter-modal-title" className="mt-1.5 font-serif text-2xl sm:text-3xl leading-tight text-realm-text">
                  {letter.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-realm-muted transition-colors hover:border-white/35 hover:text-realm-text"
                aria-label="Cerrar carta"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Cuerpo de la carta con scroll */}
            <div className="overflow-y-auto px-6 py-6 sm:px-8 space-y-4">
              <p className="font-hand text-2xl text-realm-accent">Para {SITE_INFO.forName},</p>

              {letter.paragraphs.map((p, idx) => (
                <p key={idx} className="text-[15px] leading-[1.78] text-realm-text/90">
                  {p}
                </p>
              ))}

              {/* Recordatorio destacado */}
              <div
                className={`mt-6 border px-4 py-3.5 ${
                  isPunkPaper
                    ? 'border-realm-accent/50 bg-realm-accent/10 rounded-sm'
                    : 'border-realm-accent/25 bg-realm-accent/8 rounded-2xl'
                }`}
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-realm-accent">
                  Recuerda esto
                </p>
                <p className="mt-1 font-serif italic text-xl text-realm-text">{letter.affirmation}</p>
              </div>

              <div className="pt-4">
                <p className="font-hand text-[1.75rem] leading-tight text-realm-text">{letter.signature}</p>
                <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.16em] text-realm-muted">
                  — {SITE_INFO.fromName}
                </p>
              </div>
            </div>

            {/* Acciones inferiores */}
            <div className="flex items-center justify-between gap-3 border-t border-white/10 px-6 py-4 sm:px-8">
              <button
                type="button"
                onClick={() => onToggleSave(letter.id)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                  isSaved
                    ? 'border-realm-accent/60 bg-realm-accent/18 text-realm-text'
                    : 'border-white/15 bg-white/[0.03] text-realm-muted hover:border-white/30 hover:text-realm-text'
                }`}
              >
                <Heart className={`h-3.5 w-3.5 ${isSaved ? 'fill-realm-accent text-realm-accent' : ''}`} />
                {isSaved ? 'Guardada en el corazón' : 'Guardar carta'}
              </button>

              <button
                type="button"
                onClick={onClose}
                className="rounded-full bg-realm-text px-5 py-2 text-xs font-semibold text-realm-bg transition-transform hover:scale-[1.02] active:scale-95"
              >
                Listo
              </button>
            </div>
          </motion.article>
        </div>
      )}
    </AnimatePresence>
  )
}
