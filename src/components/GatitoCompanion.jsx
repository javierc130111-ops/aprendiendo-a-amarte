import { motion, useReducedMotion } from 'framer-motion';

// Decorativo: no captura clics. Ajusta `className` si choca con el dock.
export default function GatitoCompanion({ className = 'bottom-24 left-2' }) {
  const quieto = useReducedMotion();
  const loop = (duration, repeatDelay = 0) => ({ duration, repeat: Infinity, repeatDelay, ease: 'easeInOut' });

  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none fixed z-30 w-16 sm:w-24 ${className}`}
      animate={quieto ? undefined : { x: [0, 10, 0] }}
      transition={loop(5, 7)}
    >
      <svg viewBox="0 0 100 100" className="w-full drop-shadow-lg">
        <motion.path
          d="M68 84 C94 88 96 62 82 56"
          fill="none" stroke="#8b8f98" strokeWidth="9" strokeLinecap="round"
          style={{ originX: 0, originY: 1 }}
          animate={quieto ? undefined : { rotate: [0, 12, -4, 0] }}
          transition={loop(3)}
        />
        <ellipse cx="48" cy="74" rx="26" ry="22" fill="#9ca0a9" />
        <path d="M22 34 L24 8 L42 22 Z M74 34 L72 8 L54 22 Z" fill="#9ca0a9" />
        <circle cx="48" cy="40" r="26" fill="#a9adb6" />
        <motion.g
          style={{ originX: 0.5, originY: 0.5 }}
          animate={quieto ? undefined : { scaleY: [1, 0.1, 1] }}
          transition={loop(0.25, 4)}
        >
          <circle cx="38" cy="39" r="6" fill="#f2c94c" />
          <circle cx="58" cy="39" r="6" fill="#f2c94c" />
          <ellipse cx="38" cy="39" rx="2.5" ry="5" fill="#1f2128" />
          <ellipse cx="58" cy="39" rx="2.5" ry="5" fill="#1f2128" />
        </motion.g>
        <path d="M45 48 h6 l-3 4 Z" fill="#e8959f" />
        <path d="M30 50 H14 M31 55 L17 60 M66 50 H82 M65 55 L79 60" stroke="#e8e9ee" strokeWidth="1.2" />
        <ellipse cx="38" cy="94" rx="8" ry="5" fill="#b9bdc5" />
        <ellipse cx="58" cy="94" rx="8" ry="5" fill="#b9bdc5" />
      </svg>
    </motion.div>
  );
}
