import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Flag, CheckCircle2, Waves } from 'lucide-react'
import { LETTERS, REALMS, TEAM_RULES } from '../../data/content'
import BrandMark from '../BrandMark'
import { EnvelopeCard, LetterModal } from '../EnvelopeCard'

export default function TruceRealm({ savedLetters, onToggleSave, onBackHome }) {
  const [openLetter, setOpenLetter] = useState(null)
  const [truceAccepted, setTruceAccepted] = useState(false)
  const realm = REALMS.find((r) => r.id === 'tregua')
  const letters = LETTERS.tregua || []

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-14"
    >
      {/* Cabecera — amarillo suave y ondas lentas */}
      <section className="space-y-6 pt-2">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 rounded-full border border-realm-accent/25 bg-realm-surface/80 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-realm-muted transition-colors hover:border-realm-accent/60 hover:text-realm-text"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Volver a Nosotros
        </button>

        <div className="flex flex-col gap-6 border-b border-realm-accent/18 pb-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-realm-accent/35 bg-realm-accent/12 px-3.5 py-1">
              <Waves className="h-3.5 w-3.5 text-realm-accent" />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-realm-accent">
                02 · {realm.mood}
              </span>
            </div>

            <h1 className="font-serif text-[clamp(2.6rem,6vw,4.5rem)] leading-[0.96] text-realm-text">
              {realm.title}
            </h1>

            <p className="font-serif italic text-xl sm:text-2xl text-realm-accent">
              {realm.subtitle}
            </p>

            <p className="text-sm sm:text-[15px] leading-[1.75] text-realm-muted">
              {realm.description}
            </p>
          </div>

          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-realm-accent/30 bg-realm-surface text-realm-accent">
            <BrandMark realm="tregua" className="h-9 w-9" />
          </div>
        </div>
      </section>

      {/* Bandera blanca / botón interactivo de tregua */}
      <section className="relative overflow-hidden rounded-3xl border border-realm-accent/25 bg-realm-surface/90 p-6 sm:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-realm-accent">
              Pausa tranquila
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl leading-tight text-realm-text">
              No es tú contra mí: somos los dos contra el problema.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setTruceAccepted((v) => !v)}
            className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-full border px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] transition-all active:scale-95 ${
              truceAccepted
                ? 'border-realm-text bg-realm-text text-realm-bg'
                : 'border-realm-accent/60 bg-realm-accent/15 text-realm-text hover:bg-realm-accent/25'
            }`}
          >
            {truceAccepted ? <CheckCircle2 className="h-4 w-4" /> : <Flag className="h-4 w-4 text-realm-accent" />}
            {truceAccepted ? 'Tregua en marcha' : 'Pedir tregua'}
          </button>
        </div>

        <AnimatePresence>
          {truceAccepted && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <p className="mt-5 border-t border-realm-accent/20 pt-4 font-hand text-2xl text-realm-text/90">
                “Gracias por bajar un cambio conmigo. Cuando estés lista, hablamos despacio, nos escuchamos de verdad y nos volvemos a abrazar.”
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Reglas de nuestro equipo */}
      <section className="space-y-5">
        <h2 className="font-serif text-2xl sm:text-3xl text-realm-text">Acuerdos de nuestro equipo</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {TEAM_RULES.map((rule) => (
            <div
              key={rule.number}
              className="rounded-3xl border border-realm-accent/16 bg-realm-surface/80 p-6 transition-colors hover:border-realm-accent/35"
            >
              <span className="font-mono text-xs text-realm-accent">{rule.number}</span>
              <h3 className="mt-1.5 font-serif text-2xl text-realm-text">{rule.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-realm-muted">{rule.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Cartas honestas */}
      <section className="space-y-5">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-serif text-2xl sm:text-3xl text-realm-text">Cartas para después de una discusión</h2>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-realm-muted">
            {letters.length} sobres
          </span>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {letters.map((letter) => (
            <EnvelopeCard
              key={letter.id}
              letter={letter}
              variant="tregua"
              isSaved={savedLetters.includes(letter.id)}
              onOpen={setOpenLetter}
            />
          ))}
        </div>
      </section>

      <LetterModal
        letter={openLetter}
        variant="tregua"
        isSaved={openLetter ? savedLetters.includes(openLetter.id) : false}
        onToggleSave={onToggleSave}
        onClose={() => setOpenLetter(null)}
      />
    </motion.div>
  )
}
