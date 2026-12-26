import { motion } from 'framer-motion'
import { ArrowUpRight, Disc3, Sparkles, Heart } from 'lucide-react'
import { CIERRE_NAVIDAD, REALMS, SITE_INFO } from '../../data/content'
import BrandMark from '../BrandMark'
import ReasonDeck from '../ReasonDeck'

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
}

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 280, damping: 26 } },
}

export default function HomeSanctuary({ onSelectRealm, onOpenMixtape }) {
  const emotionalRealms = REALMS.filter((r) => r.id !== 'home')

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-20 sm:space-y-24">
      {/* HERO — Portada tipo libro virtual / mixtape */}
      <section className="grid items-center gap-12 pt-4 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7 space-y-6">
          <motion.div variants={item} className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-3.5 py-1.5 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-realm-accent animate-pulse-soft" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-realm-muted">
              {SITE_INFO.editionLabel} · Para {SITE_INFO.forName}
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="font-serif text-[clamp(3.1rem,8vw,5.8rem)] leading-[0.94] tracking-[-0.02em] text-realm-text"
          >
            Aprendiendo
            <span className="block italic text-realm-accent">a amarte</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="font-serif italic text-xl sm:text-2xl text-realm-text/80"
          >
            {SITE_INFO.subtitle}
          </motion.p>

          <motion.p
            variants={item}
            className="max-w-xl text-sm sm:text-[15px] leading-[1.75] text-realm-muted"
          >
            {SITE_INFO.heroIntro}
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                const el = document.getElementById('nuestros-rincones')
                el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }}
              className="group inline-flex items-center gap-2 rounded-full bg-realm-text px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#08080c] transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Explorar rincones
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={onOpenMixtape}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-3 text-xs font-medium tracking-wide text-realm-text/90 backdrop-blur-md transition-colors hover:border-realm-accent/50 hover:bg-realm-accent/10"
            >
              <Disc3 className="h-4 w-4 text-realm-accent" />
              Abrir mixtape
            </button>
          </motion.div>

          <motion.p variants={item} className="font-mono text-[10px] uppercase tracking-[0.18em] text-realm-muted/70">
            {SITE_INFO.startDateLabel}
          </motion.p>
        </div>

        {/* Mazo interactivo de acceso rápido */}
        <motion.div variants={item} className="lg:col-span-5">
          <ReasonDeck compact />
        </motion.div>
      </section>

      {/* NUESTROS RINCONES */}
      <section id="nuestros-rincones" className="scroll-mt-24 space-y-8">
        <motion.div variants={item} className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-realm-accent">
              <Sparkles className="h-3.5 w-3.5" />
              Nuestros rincones
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-5xl leading-[1.05] text-realm-text">
              ¿Cómo se siente hoy tu corazón?
            </h2>
          </div>
          <p className="max-w-xs text-xs leading-relaxed text-realm-muted">
            Cada puerta cambia el ambiente, los colores y las palabras para acompañarte justo donde estás.
          </p>
        </motion.div>

        <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
          {emotionalRealms.map((realm, idx) => (
            <motion.button
              key={realm.id}
              variants={item}
              type="button"
              onClick={() => onSelectRealm(realm.id)}
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.99 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              className="group relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#101015]/85 p-6 sm:p-7 text-left backdrop-blur-md transition-colors hover:border-white/25"
            >
              {/* Resplandor cromático de cada sección */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full opacity-20 blur-3xl transition-all duration-700 group-hover:scale-125 group-hover:opacity-35"
                style={{ background: `radial-gradient(circle, ${realm.accent}, ${realm.accent2})` }}
              />

              <div className="relative flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/12 bg-black/35 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3"
                    style={{ color: realm.accent }}
                  >
                    <BrandMark realm={realm.id} className="h-6 w-6" />
                  </span>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-realm-muted">
                      Rincón {realm.code}
                    </span>
                    <p className="font-mono text-[10px] tracking-wide" style={{ color: realm.accent }}>
                      {realm.mood}
                    </p>
                  </div>
                </div>

                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/12 text-realm-muted transition-all group-hover:border-white/30 group-hover:text-realm-text">
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>

              <div className="relative my-5">
                <h3 className="font-serif text-2xl sm:text-[1.95rem] leading-[1.12] text-realm-text">
                  {realm.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-realm-muted">{realm.description}</p>
              </div>

              <div className="relative flex items-center justify-between border-t border-white/8 pt-3.5">
                <span className="font-hand text-lg text-realm-text/75">“{realm.whisper}”</span>
                <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.16em] text-realm-muted">
                  Entrar · {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* CIERRE NAVIDEÑO — Sección final de "Nosotros" */}
      <motion.section
        variants={item}
        className="relative overflow-hidden rounded-3xl border border-realm-accent/22 bg-gradient-to-br from-realm-surface via-realm-surface/90 to-realm-bg p-7 sm:p-10 md:p-12"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-0 h-56 w-56 rounded-full opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(circle, var(--realm-accent), var(--realm-accent-2))' }}
        />

        <div className="relative mx-auto max-w-2xl space-y-5 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-realm-accent/30 bg-realm-accent/10 px-3.5 py-1">
            <Heart className="h-3.5 w-3.5 fill-realm-accent text-realm-accent" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-realm-accent">
              Cierre · Diciembre
            </span>
          </div>

          <p className="whitespace-pre-line font-serif text-[1.35rem] sm:text-[1.6rem] leading-[1.6] text-realm-text/95">
            {CIERRE_NAVIDAD}
          </p>
        </div>
      </motion.section>
    </motion.div>
  )
}
