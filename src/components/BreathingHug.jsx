import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, Wind, Play, Square } from 'lucide-react'

const HUG_STORAGE_KEY = 'aaa_virtual_hugs'

const PHASES = [
  { label: 'Inhala despacio', seconds: 4, scale: 1.28, hint: 'Llena el pecho con calma' },
  { label: 'Sostén un momento', seconds: 4, scale: 1.28, hint: 'Quédate aquí, sin prisa' },
  { label: 'Exhala suave', seconds: 6, scale: 0.92, hint: 'Suelta los hombros y la mandíbula' },
]

export default function BreathingHug() {
  const [isBreathing, setIsBreathing] = useState(false)
  const [phaseIdx, setPhaseIdx] = useState(0)
  const [cycles, setCycles] = useState(0)
  const [hugPulseId, setHugPulseId] = useState(0)
  const [hugMessage, setHugMessage] = useState('')
  const [hugCount, setHugCount] = useState(() => {
    try {
      const saved = localStorage.getItem(HUG_STORAGE_KEY)
      return saved ? parseInt(saved, 10) || 0 : 0
    } catch {
      return 0
    }
  })

  useEffect(() => {
    if (!isBreathing) return
    const current = PHASES[phaseIdx]
    const timer = setTimeout(() => {
      const next = (phaseIdx + 1) % PHASES.length
      setPhaseIdx(next)
      if (next === 0) setCycles((c) => c + 1)
    }, current.seconds * 1000)
    return () => clearTimeout(timer)
  }, [isBreathing, phaseIdx])

  const sendHug = () => {
    const messages = [
      'Aquí tienes un abrazo largo, sin soltar primero.',
      'Apretón suave de oso. Respira, ya te tengo.',
      'Abrazo con manta y cero pendientes por un rato.',
      'Si pudiera teletransportarme, te abrazaba justo ahora.',
    ]
    const nextCount = hugCount + 1
    setHugCount(nextCount)
    setHugPulseId((id) => id + 1)
    setHugMessage(messages[(nextCount - 1) % messages.length])
    try {
      localStorage.setItem(HUG_STORAGE_KEY, String(nextCount))
    } catch {
      // Ignorar errores de almacenamiento
    }
  }

  const toggleBreathing = () => {
    if (isBreathing) {
      setIsBreathing(false)
      setPhaseIdx(0)
    } else {
      setIsBreathing(true)
      setPhaseIdx(0)
    }
  }

  const activePhase = PHASES[phaseIdx]

  return (
    <div className="relative overflow-hidden rounded-[2.25rem] border border-realm-text/15 bg-gradient-to-br from-realm-surface via-realm-surface/90 to-realm-bg p-6 sm:p-10">
      <div className="grid items-center gap-8 md:grid-cols-2">
        {/* Círculo de respiración guiada */}
        <div className="relative flex min-h-[260px] items-center justify-center">
          {/* Ondas cuando se envía un abrazo */}
          <AnimatePresence>
            {hugPulseId > 0 && (
              <motion.span
                key={hugPulseId}
                initial={{ scale: 0.7, opacity: 0.7 }}
                animate={{ scale: 2.1, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute h-36 w-36 rounded-full border-2 border-[#efe9dc]/50"
              />
            )}
          </AnimatePresence>

          {/* Halo exterior */}
          <motion.div
            animate={{
              scale: isBreathing ? activePhase.scale * 1.12 : 1,
              opacity: isBreathing ? 0.35 : 0.16,
            }}
            transition={{
              duration: isBreathing ? activePhase.seconds : 1.2,
              ease: 'easeInOut',
            }}
            className="absolute h-44 w-44 rounded-full bg-[#8bb8ad]/35 blur-2xl"
          />

          {/* Orbe principal */}
          <motion.div
            animate={{
              scale: isBreathing ? activePhase.scale : [1, 1.04, 1],
            }}
            transition={
              isBreathing
                ? { duration: activePhase.seconds, ease: 'easeInOut' }
                : { duration: 5.5, repeat: Infinity, ease: 'easeInOut' }
            }
            className="relative flex h-44 w-44 flex-col items-center justify-center rounded-full border border-[#efe9dc]/25 bg-gradient-to-b from-[#1a343d]/90 to-[#0e2027]/95 text-center shadow-2xl shadow-black/50"
          >
            <Wind className="h-5 w-5 text-[#8bb8ad]" />
            <p className="mt-2 px-4 font-serif text-xl leading-tight text-[#efe9dc]">
              {isBreathing ? activePhase.label : 'Modo pausa'}
            </p>
            <p className="mt-1 px-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[#96adb0]">
              {isBreathing ? `${activePhase.seconds} segundos` : '4 · 4 · 6'}
            </p>
          </motion.div>
        </div>

        {/* Texto y botones */}
        <div className="space-y-5 text-left">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8bb8ad]">
              Botón de refugio · Siesta infinita
            </p>
            <h3 className="mt-2 font-serif text-3xl sm:text-4xl leading-[1.1] text-[#efe9dc]">
              Abrazo virtual y respiración guiada
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#a8bdc0]">
              {isBreathing
                ? activePhase.hint
                : 'Cuando la cabeza vaya demasiado rápido o el cuerpo esté tenso, quédate aquí un minuto. No hay nada urgente que resolver en este segundo.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={toggleBreathing}
              className="inline-flex items-center gap-2 rounded-full border border-[#8bb8ad]/50 bg-[#8bb8ad]/18 px-5 py-2.5 text-xs font-medium tracking-wide text-[#efe9dc] transition-all hover:bg-[#8bb8ad]/28 active:scale-95"
            >
              {isBreathing ? <Square className="h-3.5 w-3.5 fill-current" /> : <Play className="h-3.5 w-3.5 fill-current" />}
              {isBreathing ? 'Detener respiración' : 'Respirar conmigo'}
            </button>

            <button
              type="button"
              onClick={sendHug}
              className="inline-flex items-center gap-2 rounded-full bg-[#efe9dc] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#071216] transition-transform hover:scale-[1.02] active:scale-95"
            >
              <Heart className="h-3.5 w-3.5 fill-[#071216]" />
              Pedir un abrazo virtual
            </button>
          </div>

          <AnimatePresence mode="wait">
            {hugMessage && (
              <motion.div
                key={hugPulseId}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="rounded-2xl border border-[#efe9dc]/15 bg-[#12262e]/70 px-4 py-3"
              >
                <p className="font-hand text-xl text-[#efe9dc]">“{hugMessage}”</p>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex flex-wrap gap-4 pt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#96adb0]">
            <span>Abrazos guardados: {hugCount}</span>
            {cycles > 0 && <span>Ciclos completados: {cycles}</span>}
          </div>
        </div>
      </div>
    </div>
  )
}
