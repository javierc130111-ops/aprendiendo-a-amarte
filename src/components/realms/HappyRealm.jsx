import { motion } from 'framer-motion'
import { ArrowLeft, Film, Sparkles } from 'lucide-react'
import { REALMS } from '../../data/content'
import BrandMark from '../BrandMark'
import PolaroidGallery from '../PolaroidGallery'

export default function HappyRealm({ onBackHome }) {
  const realm = REALMS.find((r) => r.id === 'felices')

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-12"
    >
      {/* Cabecera — naranja atardecer y hojas */}
      <section className="space-y-6 pt-2">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 rounded-full border border-realm-accent/25 bg-realm-surface/80 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-realm-muted transition-colors hover:border-realm-accent/55 hover:text-realm-text"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Volver a Nosotros
        </button>

        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-realm-accent/35 bg-realm-accent/12 px-3.5 py-1">
              <Film className="h-3.5 w-3.5 text-realm-accent" />
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-realm-accent">
                Rollo 03 · {realm.mood}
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

          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-realm-accent/30 bg-realm-surface text-realm-accent">
            <BrandMark realm="felices" className="h-9 w-9" />
          </div>
        </div>

        {/* Tira perforada de película 35mm */}
        <div className="space-y-1.5 pt-2">
          <div className="film-sprockets opacity-80" />
          <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.22em] text-realm-accent/80">
            <span>GALERÍA · 35MM</span>
            <span className="inline-flex items-center gap-1">
              <Sparkles className="h-2.5 w-2.5" /> Toca para voltear cada postal
            </span>
          </div>
        </div>
      </section>

      {/* Galería Polaroid */}
      <PolaroidGallery />

      {/* Cierre de rollo */}
      <div className="space-y-1.5 pt-4">
        <div className="film-sprockets opacity-60" />
        <p className="pt-3 text-center font-hand text-2xl text-realm-text/80">
          “Quedan muchísimos rollos todavía por llenar contigo.”
        </p>
      </div>
    </motion.div>
  )
}
