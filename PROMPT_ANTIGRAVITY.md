Actualiza "Aprendiendo a amarte" (React 18, Vite 6, Tailwind 3.4, Framer Motion). Ya copié en la raíz: src/components/GatitoCompanion.jsx, src/data/novedades.js y public/assets/fotos/gatito-{ojos,navidad,siesta}.svg. Lee el código antes de cambiarlo.

1. Integra novedades.js en src/data/content.js, que debe quedar como único archivo editable (luego borra novedades.js). Respeta nombres de exports y forma de los datos: APODOS, títulos e intros, cartas de dudas y tregua, razones (deben seguir siendo 14: sustituye las que repitan idea o sean genéricas), playlistUrl, MIXTAPE en el orden exacto y el cierre navideño sin cambiar una palabra.
2. Renombra solo lo visible: Santuario -> "Nosotros", #dudas -> "Cuando dudes", #tregua -> "Tregua", #felices -> "Recuerdos", #calma -> "Calma". No cambies los hashes.
3. Monta <GatitoCompanion /> una sola vez, fuera de las vistas. Comprueba a 360px de ancho que no tape el dock ni botones; ajusta su className si hace falta.
4. Añade las tres postales gatito a la galería Polaroid sin quitar foto1..6. Rutas con `${import.meta.env.BASE_URL}assets/fotos/...`.
5. Muestra CIERRE_NAVIDAD como sección final de "Nosotros", respetando saltos de línea (whitespace-pre-line).
6. Ambientación solo con color, textura, tipografía y movimiento, sin dibujar personajes ni usar arte o logos oficiales: Cuando dudes = punk romántico, papel y rojo; Tregua = amarillo suave y ondas lentas; Recuerdos = naranja atardecer y hojas; Calma = formas redondas y acolchadas, azul verdoso y crema. En Nobu y Nana no menciones a Ren. En Nosotros conserva la vibra Lil Peep.
7. Conserva el sistema RGB de Tailwind (rgb(var(--x) / <alpha-value>)) y respeta prefers-reduced-motion.
8. No escribas nada que revele o insinúe un regalo sorpresa (tampoco en nombres visibles, alt o comentarios).
9. Ejecuta npm.cmd run build y npm.cmd run preview; prueba los 5 universos en móvil y escritorio. No hagas commit ni push sin que yo lo pida.
