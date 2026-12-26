import { useMemo } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'

// Luz, textura y movimiento ambiental por universo (solo color, forma y ritmo)
const REALM_ATMOSPHERE = {
  // Nosotros — vibra Lil Peep nocturna
  home: {
    orb1: 'rgba(228, 167, 194, 0.16)',
    orb2: 'rgba(216, 180, 138, 0.11)',
    particle: 'rgba(245, 238, 242, 0.5)',
    drift: 'float',
  },
  // Cuando dudes — punk romántico, papel y rojo
  dudas: {
    orb1: 'rgba(214, 54, 76, 0.18)',
    orb2: 'rgba(244, 237, 227, 0.08)',
    particle: 'rgba(214, 54, 76, 0.55)',
    drift: 'ember',
  },
  // Tregua — amarillo suave y ondas lentas
  tregua: {
    orb1: 'rgba(232, 207, 130, 0.15)',
    orb2: 'rgba(245, 238, 214, 0.08)',
    particle: 'rgba(232, 207, 130, 0.48)',
    drift: 'wave',
  },
  // Recuerdos — naranja atardecer y hojas
  felices: {
    orb1: 'rgba(240, 154, 89, 0.18)',
    orb2: 'rgba(216, 180, 106, 0.14)',
    particle: 'rgba(240, 154, 89, 0.58)',
    drift: 'leaves',
  },
  // Calma — azul verdoso y crema acolchado
  calma: {
    orb1: 'rgba(123, 188, 180, 0.18)',
    orb2: 'rgba(242, 234, 220, 0.1)',
    particle: 'rgba(242, 234, 220, 0.48)',
    drift: 'breathe',
  },
}

export default function AmbientCanvas({ activeRealm }) {
  const prefersReduced = useReducedMotion()
  const atmosphere = REALM_ATMOSPHERE[activeRealm] || REALM_ATMOSPHERE.home

  // Coordenadas deterministas para evitar saltos en cada render
  const particles = useMemo(() => {
    return Array.from({ length: 18 }, (_, i) => {
      const seed = (i * 9301 + 49297) % 233280
      const rand1 = seed / 233280
      const seed2 = (seed * 9301 + 49297) % 233280
      const rand2 = seed2 / 233280
      return {
        id: i,
        left: `${(rand1 * 100).toFixed(2)}%`,
        top: `${(rand2 * 100).toFixed(2)}%`,
        size: 2 + (i % 4) * 1.3,
        duration: 9 + (i % 6) * 2.5,
        delay: (i % 8) * -1.4,
        rot: (i % 2 === 0 ? 1 : -1) * (18 + (i % 5) * 10),
      }
    })
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      {/* Orbes de luz atmosférica difusa */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`orbs-${activeRealm}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0.01 : 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <motion.div
            animate={
              prefersReduced
                ? undefined
                : { x: [0, 26, -16, 0], y: [0, -22, 16, 0], scale: [1, 1.07, 0.96, 1] }
            }
            transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-32 -left-24 h-[34rem] w-[34rem] rounded-full blur-[120px]"
            style={{ background: atmosphere.orb1 }}
          />
          <motion.div
            animate={
              prefersReduced
                ? undefined
                : { x: [0, -30, 16, 0], y: [0, 20, -18, 0], scale: [1, 0.94, 1.06, 1] }
            }
            transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-36 -right-24 h-[36rem] w-[36rem] rounded-full blur-[130px]"
            style={{ background: atmosphere.orb2 }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Cuando dudes: textura sutil de papel y trama */}
      {activeRealm === 'dudas' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.9 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0.01 : 0.5 }}
          className="absolute inset-0 paper-texture"
        />
      )}

      {/* Tregua: ondas lentas en amarillo suave */}
      {activeRealm === 'tregua' && (
        <motion.svg
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.24 }}
          exit={{ opacity: 0 }}
          viewBox="0 0 1440 420"
          preserveAspectRatio="none"
          className="absolute bottom-0 inset-x-0 h-[44vh] w-full"
        >
          <motion.path
            d="M0,180 C240,120 480,240 720,180 C960,120 1200,240 1440,180 L1440,420 L0,420 Z"
            fill="rgba(232, 207, 130, 0.22)"
            animate={prefersReduced ? undefined : { y: [0, -16, 0] }}
            transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.path
            d="M0,250 C280,290 560,190 840,250 C1120,310 1300,220 1440,245 L1440,420 L0,420 Z"
            fill="rgba(245, 238, 214, 0.14)"
            animate={prefersReduced ? undefined : { y: [0, 14, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.svg>
      )}

      {/* Nosotros: órbitas discretas de mixtape nocturna */}
      {activeRealm === 'home' && (
        <svg
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] opacity-[0.06]"
          viewBox="0 0 800 800"
          fill="none"
        >
          <circle cx="400" cy="400" r="190" stroke="#f5eef2" strokeWidth="0.8" strokeDasharray="4 10" />
          <circle cx="400" cy="400" r="290" stroke="#f5eef2" strokeWidth="0.6" />
          <circle cx="400" cy="400" r="380" stroke="#e4a7c2" strokeWidth="0.6" strokeDasharray="2 14" />
        </svg>
      )}

      {/* Calma: anillos suaves y acolchados */}
      {activeRealm === 'calma' && (
        <motion.div
          animate={prefersReduced ? undefined : { scale: [1, 1.06, 1], opacity: [0.1, 0.18, 0.1] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[34rem] w-[34rem] rounded-full border-[26px] border-[#7bbcb4]/20 blur-sm"
        />
      )}

      {/* Partículas sutiles adaptadas a cada universo */}
      {!prefersReduced &&
        particles.map((p) => {
          const isLeaves = atmosphere.drift === 'leaves'
          const yRange =
            isLeaves
              ? [-24, 96]
              : atmosphere.drift === 'ember'
                ? [26, -84]
                : atmosphere.drift === 'wave'
                  ? [0, -18, 0]
                  : [0, -28]

          const width = isLeaves ? p.size * 2.5 : p.size
          const height = isLeaves ? p.size * 1.15 : p.size

          return (
            <motion.span
              key={`${activeRealm}-${p.id}`}
              className="absolute"
              style={{
                left: p.left,
                top: p.top,
                width,
                height,
                borderRadius: isLeaves ? '9999px 0 9999px 0' : '9999px',
                backgroundColor: atmosphere.particle,
              }}
              animate={{
                y: yRange,
                x: isLeaves ? [0, 18, -10, 8] : 0,
                rotate: isLeaves ? [p.rot, p.rot + 75, p.rot + 140] : 0,
                opacity: [0, isLeaves ? 0.42 : 0.46, 0],
                scale: atmosphere.drift === 'breathe' ? [0.8, 1.35, 0.8] : 1,
              }}
              transition={{
                duration: isLeaves ? p.duration * 1.15 : p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          )
        })}

      {/* Grano fino de película 35mm */}
      <div className="film-grain" />
    </div>
  )
}
