// Emblemas vectoriales originales y minimalistas inspirados en la estética de cada universo
export default function BrandMark({ realm = 'home', className = 'w-6 h-6' }) {
  switch (realm) {
    // Dudas: nube + estrellita / aura tierna y nocturna
    case 'dudas':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M8.5 21.5h14.2a4.8 4.8 0 0 0 .8-9.53A6.5 6.5 0 0 0 11 10.6a4.3 4.3 0 0 0-2.5 10.9Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 14.5c0 0-3.2 2-3.2 3.8a1.8 1.8 0 0 0 3.2 1.1 1.8 1.8 0 0 0 3.2-1.1c0-1.8-3.2-3.8-3.2-3.8Z"
            fill="currentColor"
            fillOpacity="0.85"
          />
          <path d="M10.5 25.2l-.7 1.8M16 25.6l-.7 1.8M21.5 25.2l-.7 1.8" stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )

    // Tregua: flor/sello punk tipo fanzine con trazo limpio
    case 'tregua':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="11" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 2.5" />
          <path
            d="M16 8.5l1.9 5.1 5.4.2-4.2 3.3 1.5 5.2L16 19.3l-4.6 3 1.5-5.2-4.2-3.3 5.4-.2L16 8.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
            fill="currentColor"
            fillOpacity="0.18"
          />
        </svg>
      )

    // Felices: espiral sutil + obturador 35mm
    case 'felices':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="4.5" y="7.5" width="23" height="17" rx="3.5" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M16 16m-1.2 0a1.2 1.2 0 1 0 2.4 0 2.6 2.6 0 1 0-5.2 0 4.3 4.3 0 1 0 8.6 0"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="23.2" cy="11.2" r="1.1" fill="currentColor" />
        </svg>
      )

    // Calma: luna creciente descansando sobre horizonte tranquilo
    case 'calma':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M20.5 18.8a6.8 6.8 0 0 1-8.8-8.8 7.5 7.5 0 1 0 8.8 8.8Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
            fill="currentColor"
            fillOpacity="0.15"
          />
          <path d="M21 9v3M19.5 10.5h3" stroke="#efe9dc" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M7.5 24.5h17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.55" />
        </svg>
      )

    // Núcleo central: constelación + corazón orbital
    default:
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="11.5" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.3" />
          <path
            d="M16 22.8s-6.8-4.1-6.8-8.8a3.8 3.8 0 0 1 6.8-2.3 3.8 3.8 0 0 1 6.8 2.3c0 4.7-6.8 8.8-6.8 8.8Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="14.9" r="1.3" fill="#e8b4c4" />
        </svg>
      )
  }
}
