import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, HeartHandshake, FileText } from 'lucide-react'
import { GROUNDING_TRUTHS, LETTERS, REALMS } from '../../data/content'
import BrandMark from '../BrandMark'
import { EnvelopeCard, LetterModal } from '../EnvelopeCard'

export default function DoubtsRealm({ savedLetters, onToggleSave, onBackHome }) {
  const [openLetter, setOpenLetter] = useState(null)
  const realm = REALMS.find((r) => r.id === 'dudas')
  const letters = LETTERS.dudas || []

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-14"
    >
      {/* Cabecera — punk romántico, papel y rojo */}
      <section className="space-y-6 pt-2">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 rounded-sm border border-realm-text/20 bg-realm-surface/80 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-realm-muted transition-colors hover:border-realm-accent/65 hover:text-realm-text"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Volver a Nosotros
        </button>

        <div className="flex flex-col gap-6 border-b border-dashed border-realm-text/20 pb-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 border border-realm-accent/60 bg-realm-accent/14 px-3 py-1 -rotate-1">
              <FileText className="h-3.5 w-3.5 text-realm-accent" />
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-realm-text">
                01 · {realm.mood}
              </span>
            </div>

            <h1 className="font-serif text-[clamp(2.6rem,6vw,4.5rem)] leading-[0.95] text-realm-text">
              {realm.title}
            </h1>

            <p className="font-serif italic text-xl sm:text-2xl text-realm-accent">
              {realm.subtitle}
            </p>

            <p className="text-sm sm:text-[15px] leading-[1.75] text-realm-muted">
              {realm.description}
            </p>
          </div>

          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-sm border border-realm-accent/40 bg-realm-surface text-realm-accent rotate-2 shadow-xl shadow-black/40">
            <BrandMark realm="dudas" className="h-9 w-9" />
          </div>
        </div>
      </section>

      {/* 3 verdades rápidas en tarjetas de papel */}
      <section className="paper-texture rounded-sm border border-realm-text/18 bg-realm-surface/90 p-6 sm:p-8">
        <div className="mb-5 flex items-center gap-2">
          <HeartHandshake className="h-4 w-4 text-realm-accent" />
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-realm-accent">
            Tres verdades para leer en este segundo
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {GROUNDING_TRUTHS.map((truth, idx) => (
            <div
              key={idx}
              className="rounded-sm border border-dashed border-realm-text/18 bg-realm-bg/65 p-5"
            >
              <span className="font-mono text-[10px] text-realm-accent">0{idx + 1}</span>
              <p className="mt-2 font-serif italic text-xl leading-snug text-realm-text">{truth}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Sobres interactivos */}
      <section className="space-y-5">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-serif text-2xl sm:text-3xl text-realm-text">Sobres para abrir despacio</h2>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-realm-muted">
            {letters.length} cartas
          </span>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {letters.map((letter) => (
            <EnvelopeCard
              key={letter.id}
              letter={letter}
              variant="dudas"
              isSaved={savedLetters.includes(letter.id)}
              onOpen={setOpenLetter}
            />
          ))}
        </div>
      </section>

      <LetterModal
        letter={openLetter}
        variant="dudas"
        isSaved={openLetter ? savedLetters.includes(openLetter.id) : false}
        onToggleSave={onToggleSave}
        onClose={() => setOpenLetter(null)}
      />
    </motion.div>
  )
}
