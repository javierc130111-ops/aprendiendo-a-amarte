import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, MoonStar, Check } from 'lucide-react'
import { LEARNING_TOGETHER, PROMISES, REALMS } from '../../data/content'
import BrandMark from '../BrandMark'
import BreathingHug from '../BreathingHug'

const CHECK_KEY = 'aaa_calm_learning_checked'

export default function CalmRealm({ onBackHome }) {
  const realm = REALMS.find((r) => r.id === 'calma')
  const [checked, setChecked] = useState(() => {
    try {
      const saved = localStorage.getItem(CHECK_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(CHECK_KEY, JSON.stringify(checked))
    } catch {
      // Ignora errores de almacenamiento
    }
  }, [checked])

  const toggleItem = (id) => {
    setChecked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-14"
    >
      {/* Cabecera — formas redondas y acolchadas, azul verdoso y crema */}
      <section className="space-y-6 pt-2">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 rounded-full border border-realm-text/16 bg-realm-surface/80 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-realm-muted transition-colors hover:border-realm-accent/55 hover:text-realm-text"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Volver a Nosotros
        </button>

        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-realm-accent/35 bg-realm-accent/14 px-4 py-1.5">
              <MoonStar className="h-3.5 w-3.5 text-realm-text" />
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-realm-accent">
                04 · {realm.mood}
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

          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-4 border-realm-accent/25 bg-realm-surface text-realm-accent shadow-xl shadow-black/30">
            <BrandMark realm="calma" className="h-10 w-10" />
          </div>
        </div>
      </section>

      {/* Respiración y abrazo virtual */}
      <BreathingHug />

      {/* Promesas a futuro y cosas que quiero aprender contigo */}
      <section className="grid gap-8 lg:grid-cols-2">
        {/* Promesas en tarjetas acolchadas */}
        <div className="space-y-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-realm-accent">
            Promesas tranquilas
          </p>
          <h2 className="font-serif text-3xl text-realm-text">Lo que quiero cuidar contigo</h2>

          <div className="space-y-3.5 pt-1">
            {PROMISES.map((p, idx) => (
              <div
                key={p.id}
                className="rounded-[2rem] border border-realm-text/12 bg-realm-surface/85 px-6 py-5 transition-colors hover:border-realm-accent/40"
              >
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-realm-accent/15 font-mono text-[10px] text-realm-accent">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl text-realm-text">{p.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-realm-muted">{p.detail}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Lista interactiva de aprendizaje mutuo */}
        <div className="space-y-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-realm-accent">
            Lista compartida · Toca para marcar
          </p>
          <h2 className="font-serif text-3xl text-realm-text">Cosas que quiero aprender a tu lado</h2>

          <div className="space-y-3.5 pt-1">
            {LEARNING_TOGETHER.map((item) => {
              const isDone = checked.includes(item.id)
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  className={`flex w-full items-center justify-between gap-4 rounded-full border px-6 py-4 text-left transition-all ${
                    isDone
                      ? 'border-realm-accent/55 bg-realm-accent/18'
                      : 'border-realm-text/12 bg-realm-surface/75 hover:border-realm-text/28'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all ${
                        isDone
                          ? 'border-realm-accent bg-realm-accent text-realm-bg'
                          : 'border-realm-text/25 text-transparent'
                      }`}
                    >
                      <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                    </span>
                    <span
                      className={`text-sm leading-relaxed transition-colors ${
                        isDone ? 'text-realm-text' : 'text-realm-text/85'
                      }`}
                    >
                      {item.label}
                    </span>
                  </div>
                  <span className="hidden sm:inline shrink-0 rounded-full border border-realm-text/15 px-3 py-1 font-mono text-[9px] uppercase tracking-wider text-realm-muted">
                    {item.tag}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </section>
    </motion.div>
  )
}
