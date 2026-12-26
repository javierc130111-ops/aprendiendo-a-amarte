// =====================================================================
//  ARCHIVO CENTRAL DE CONTENIDO — "Aprendiendo a amarte"
// ---------------------------------------------------------------------
//  Aquí puedes editar TODOS los textos, nombres, cartas, razones,
//  fotos Polaroid, promesas y canciones sin tocar nada de código.
//  Solo cambia el texto entre comillas y guarda el archivo.
// =====================================================================

const BASE = import.meta.env.BASE_URL || '/aprendiendo-a-amarte/'

export const APODOS = { ella: 'amor', nombreElla: 'Alice', yo: 'amor', nombreYo: 'Javi' }

export const SITE_INFO = {
  title: 'Aprendiendo a amarte',
  subtitle: 'Un lugar para nosotros, en cualquier momento',
  editionLabel: 'MIXTAPE · VOL. 01',
  forName: APODOS.nombreElla,
  fromName: APODOS.nombreYo,
  startDateLabel: 'Nuestro capítulo · Desde siempre y para aprender juntos',
  heroIntro: 'Nuestro lugar, con Lil Peep de fondo y tus canciones cerquita.',
  playlistUrl:
    'https://open.spotify.com/playlist/0OvPIuB5V7Tq7pYoJ12Pa9?si=3gzXmMLXSjCoGB8QGMqqpA&utm_source=copy-link&pi=C59LhzVbRni48&sci=spotify%3Acard-config%3A7I14mircgQ0CGAqltuScuN',
  playlistName: 'Nuestra mixtape nocturna',
  footerNote: 'Hecho despacio, pensando en ti.',
}

// Metadatos de las secciones (el orden define el mapa)
// Los IDs y hashes (#dudas, #tregua, #felices, #calma) no deben cambiarse.
export const REALMS = [
  {
    id: 'home',
    code: '00',
    navLabel: 'Nosotros',
    shortLabel: 'Nosotros',
    title: 'Nosotros',
    subtitle: 'Nuestro lugar, con Lil Peep de fondo y tus canciones cerquita.',
    mood: 'Noche · Lil Peep · Mixtape',
    accent: '#e4a7c2',
    accent2: '#d8b48a',
  },
  {
    id: 'dudas',
    code: '01',
    navLabel: 'Cuando dudes',
    shortLabel: 'Dudas',
    title: 'Cuando dudes',
    subtitle: 'Cuando dudes, recuerda: yo siempre te voy a elegir a ti. Te amo demasiado.',
    mood: 'Rojo · Papel · Sin rodeos',
    description: 'Sobres sinceros para cuando la cabeza hace ruido, escritos de frente y con todo mi cariño.',
    accent: '#d6364c',
    accent2: '#f4ede3',
    whisper: 'No tienes que fingir que no dudas. Ven y dímelo.',
  },
  {
    id: 'tregua',
    code: '02',
    navLabel: 'Tregua',
    shortLabel: 'Tregua',
    title: 'Tregua',
    subtitle: 'Si la cabeza ya no puede, paramos. Somos el mismo equipo.',
    mood: 'Amarillo suave · Ondas lentas',
    description: 'Recordatorios de calma, acuerdos de equipo y cartas para leer cuando baje la marea.',
    accent: '#e8cf82',
    accent2: '#f5eed6',
    whisper: 'No es tú contra mí: somos los dos contra el problema.',
  },
  {
    id: 'felices',
    code: '03',
    navLabel: 'Galería',
    shortLabel: 'Galería',
    title: 'Galería',
    subtitle: 'Un espacio para Nina y para las fotos que vamos a ir guardando juntos.',
    mood: 'Naranja atardecer · Polaroid',
    description: 'Marca tus favoritas o agrega fotos y notas en los espacios libres. Todo se guarda en este dispositivo.',
    accent: '#f09a59',
    accent2: '#d8b46a',
    whisper: 'Coleccionar momentos contigo es mi cosa favorita.',
  },
  {
    id: 'calma',
    code: '04',
    navLabel: 'Calma',
    shortLabel: 'Calma',
    title: 'Calma',
    subtitle: 'Ven, aquí hay un abrazo grande y sin prisa.',
    mood: 'Azul verdoso · Crema · Descanso',
    description: 'Respira despacio, pide un abrazo virtual y guarda las promesas que quiero cuidar contigo.',
    accent: '#7bbcb4',
    accent2: '#f2eadc',
    whisper: 'Puedes bajar el ritmo; el mundo puede esperar un rato.',
  },
]

// =====================================================================
//  MAZO DE "RAZONES POR LAS QUE TE AMO" (14 tarjetas giratorias 3D)
// =====================================================================
export const REASONS = [
  {
    id: 'r01',
    tag: 'Familia',
    front: 'Te llevas increíble con mi mamá, mis hermanos y mi familia, aun con todo lo ruidosa que es.',
    back: 'Ver lo bien que encajas con los míos me llena el corazón más de lo que te imaginas.',
  },
  {
    id: 'r02',
    tag: 'Cuidado',
    front: 'Te preocupas muchísimo por mí.',
    back: 'Cada pregunta tuya y cada gesto atento me hacen sentir cuidado de verdad.',
  },
  {
    id: 'r03',
    tag: 'Idiomas',
    front: 'Eres muy inteligente: me encanta lo que haces con los idiomas.',
    back: 'Me fascina escucharte hablar de palabras, acentos y todo lo que sabes hacer.',
  },
  {
    id: 'r04',
    tag: 'Cariño',
    front: 'Eres amorosa y cariñosa conmigo.',
    back: 'Tu manera de acercarte, abrazar y demostrar cariño me derrite siempre.',
  },
  {
    id: 'r05',
    tag: 'Tu risa',
    front: 'Eres muy graciosa y me enamora tu sonrisa, tu risa y tus ojos.',
    back: 'Contigo hasta el día más cansado termina con una sonrisa de verdad y ganas de mirarte un rato más.',
  },
  {
    id: 'r06',
    tag: 'Tú',
    front: 'Eres hermosa.',
    back: 'Por dentro y por fuera, aunque a veces te cueste verlo con mis ojos.',
  },
  {
    id: 'r07',
    tag: 'Paz',
    front: 'Incluso en los días horribles o cuando no quiero ver a nadie, siempre voy a querer estar contigo.',
    back: 'Hasta cuando no hacemos nada, estar contigo me da paz y es mi lugar seguro.',
  },
  {
    id: 'r08',
    tag: 'Directos',
    front: 'Cuando algo se pone difícil, lo hablamos directo y nos escuchamos como equipo.',
    back: 'Prefiero mil veces entendernos de frente que un silencio que nos aleje. Cero dudas de lo que sentimos.',
  },
  {
    id: 'r09',
    tag: 'El inicio',
    front: 'Cómo empezó todo: te escribí "qué bonito" respondiendo una historia de Nina.',
    back: 'Quién diría que ese mensaje tan simple iba a traerme a la persona que más quiero en la vida.',
  },
  {
    id: 'r10',
    tag: 'Diferencias',
    front: 'Me atraen incluso las cosas en las que no coincidimos.',
    back: 'Contigo no necesito que pensemos igual en todo: me gusta descubrir tu mundo y quererte justo como eres.',
  },
  {
    id: 'r11',
    tag: 'Confianza',
    front: 'Que contigo no necesito usar ninguna armadura',
    back: 'Puedo equivocarme, hablar torpe o decir que tengo miedo, y aun así no dudar de lo que sientes por mí.',
  },
  {
    id: 'r12',
    tag: 'Siempre',
    front: 'Te amo tres millones.',
    back: 'En los días tranquilos, en los locos y en los difíciles: siempre vuelvo a elegirte.',
  },
  {
    id: 'r13',
    tag: 'Presencia',
    front: 'Un mensaje tuyo en mitad de un día gris',
    back: 'No importa si es un meme o un "ya comiste": verte aparecer en la pantalla me cambia el ánimo.',
  },
  {
    id: 'r14',
    tag: 'Esfuerzo',
    front: 'Tu esfuerzo por confiar, adaptarte y cambiar cuando algo me duele.',
    back: 'No somos perfectos, y justo por eso te valoro tanto: aun cuando cuesta, elegimos escucharnos y entendernos.',
  },
]

// =====================================================================
//  VERDADES RÁPIDAS — Sección "Cuando dudes"
// =====================================================================
export const GROUNDING_TRUTHS = [
  'Te amo tres millones, en los días bonitos y también en los pesados.',
  'No me canso de ti cuando te sientes mal. Aquí sigo y te quiero igual de fuerte.',
  'Incluso en los días horribles o cuando no quiero estar con nadie, siempre voy a querer estar contigo.',
]

// =====================================================================
//  REGLAS DE NUESTRO EQUIPO — Sección "Tregua"
// =====================================================================
export const TEAM_RULES = [
  {
    number: '01',
    title: 'Pausar no es rendirse',
    text: 'Tomarnos diez minutos para respirar y bajar la voz es cuidar lo que tenemos, no alejarnos.',
  },
  {
    number: '02',
    title: 'Decir "me dolió" antes que atacar',
    text: 'Debajo de casi cualquier enojo hay miedo, cansancio o ganas de sentirse escuchado.',
  },
  {
    number: '03',
    title: 'Prohibido irse sin recordarnos el cariño',
    text: 'Podemos no estar de acuerdo en un tema hoy y aun así seguir eligiéndonos mañana.',
  },
  {
    number: '04',
    title: 'Primero entender, luego tener la razón',
    text: 'Ganar una discusión no sirve de nada si el otro termina sintiéndose solo.',
  },
]

// =====================================================================
//  SOBRES Y CARTAS INTERACTIVAS (Agrupadas por sección)
// =====================================================================
export const LETTERS = {
  dudas: [
    {
      id: 'duda-01',
      stamp: 'ABRIR CUANDO DUDES',
      title: 'Si hoy dudas, ven y dímelo',
      preview: 'No tienes que fingir que todo está bien cuando algo te pesa.',
      date: 'Directo para ti',
      moodIcon: 'heart',
      paragraphs: [
        'Amor, si hoy dudas, no tienes que fingir que no. Ven y dímelo. Confío en ti, quiero que confíes en mí, y lo que sea que pese lo hablamos directo, como sabemos. Sigo aquí y quiero estar contigo.',
      ],
      affirmation: 'Confío en ti, y sigo aquí.',
      signature: 'Sin una sola duda, siempre aquí.',
    },
    {
      id: 'duda-02',
      stamp: 'CUANDO SOBREPIENSES',
      title: 'Para bajar el volumen cuando todo da vueltas',
      preview: 'Pequeña pausa contra los escenarios catastróficos que aún no existen.',
      date: 'Nota de emergencia suave',
      moodIcon: 'moon',
      paragraphs: [
        'Ya sé cómo se siente ese bucle: un detalle pequeño se vuelve gigante, lees entre líneas un tono que tal vez no existía y de pronto tu pecho se aprieta como si ya hubiera pasado lo peor.',
        'Hagamos un trato: si no te lo dije claramente con palabras, no asumas que estoy molesto ni que me alejé. A veces estoy cansado, distraído o simplemente lento para explicarme, pero mi amor por ti no desaparece entre mensajes.',
        'Toma un vaso de agua, apoya la espalda en algún lugar cómodo y recuerda que casi todo se ve mucho más amable cuando descansas un poco y lo hablamos juntos.',
      ],
      affirmation: 'Mañana no va a pesar igual que esta noche.',
      signature: 'Te abrazo fuerte desde aquí.',
    },
    {
      id: 'duda-03',
      stamp: 'CUANDO ESTÉS TRISTE',
      title: 'No tienes que ser fuerte todo el tiempo',
      preview: 'Está bien llorar, quedarse callada o simplemente no poder hoy.',
      date: 'Cuando el día venga pesado',
      moodIcon: 'cloud',
      paragraphs: [
        'A veces nos exigimos estar bien rápido para no preocupar a nadie. Pero conmigo no tienes que actuar ni sonreír si por dentro estás agotada.',
        'Si quieres contarme todo, te escucho sin juzgar y sin intentar "arreglarte" a la fuerza. Si solo quieres compañía en silencio, ver algo tonto o que te abrace hasta que pase el nudo en la garganta, también estoy para eso.',
        'Tu tristeza no te hace menos valiosa ni más difícil de querer. Solo te hace humana. Y a ti te quiero completa.',
      ],
      affirmation: 'Hoy se vale ir despacio. Yo te guardo el paso.',
      signature: 'Con calma y todo mi cariño.',
    },
    {
      id: 'duda-04',
      stamp: 'CUANDO TE COMPARES',
      title: 'Un recordatorio de por qué te miro así',
      preview: 'Por si hoy olvidaste todo lo bonito que eres sin darte cuenta.',
      date: 'Para leer frente al espejo',
      moodIcon: 'sparkles',
      paragraphs: [
        'Es injusto cómo a veces miras lo mejor de todos los demás mientras te juzgas con la lupa más dura posible. Si pudieras verte cinco minutos con mis ojos, dejarías de dudar de lo suficiente que eres.',
        'No me enamoré de una versión idealizada ni perfecta de ti. Me enamoré de tu voz, de tu manera de sentir tan hondo, de las cosas que te hacen reír y hasta de tu forma de enredarte cuando algo te importa mucho.',
        'No cambies quién eres por intentar encajar en un molde ajeno. A mí me gustas exactamente en tu versión real.',
      ],
      affirmation: 'Eres más que suficiente. Tal como estás hoy.',
      signature: 'Admirándote siempre.',
    },
  ],
  tregua: [
    {
      id: 'tregua-01',
      stamp: 'PAUSA Y EQUIPO',
      title: 'Alice, pausa. Respira un segundo',
      preview: 'No tenemos que resolverlo todo ahorita ni ganar nada.',
      date: 'Tregua · #01',
      moodIcon: 'shield',
      paragraphs: [
        'Alice, pausa. No tenemos que resolverlo todo ahorita ni ganar nada. Respira, descansa la cabeza y luego lo platicamos de frente. No es tú contra mí: somos los dos contra el problema.',
      ],
      affirmation: 'No es tú contra mí: somos los dos contra el problema.',
      signature: 'Tu amor, en el mismo equipo.',
    },
    {
      id: 'tregua-02',
      stamp: 'SI ME EQUIVOQUÉ YO',
      title: 'Perdón sin "peros" y con ganas de mejorar',
      preview: 'Porque equivocarse también es parte de aprender a amarte bien.',
      date: 'Nota honesta · #02',
      moodIcon: 'feather',
      paragraphs: [
        'Esta página se llama "Aprendiendo a amarte" por una razón real: todavía estoy aprendiendo. A veces me gana la torpeza, hablo sin medir el peso de un tono o me cierro cuando debería acercarme.',
        'No te pido perdón solo para que se pase el mal rato y ya. Te pido perdón porque me importa cuidar la forma en la que te sientes a mi lado. Quiero escuchar tu versión completa, entender qué te dolió y cambiar lo que tenga que cambiar.',
        'Gracias por tener la paciencia de decírmelo en lugar de rendirte en silencio.',
      ],
      affirmation: 'Te escucho. Lo que sentiste sí importa.',
      signature: 'Aprendiendo de verdad, contigo.',
    },
    {
      id: 'tregua-03',
      stamp: 'RECORDATORIO DE EQUIPO',
      title: 'Que un mal rato no nos haga olvidar todo lo bueno',
      preview: 'Para recordar que incluso en días difíciles seguimos valiendo la pena.',
      date: 'Tregua · #03',
      moodIcon: 'flame',
      paragraphs: [
        'Las parejas reales no son las que nunca discuten: son las que saben volver a acercarse sin romperse el respeto. Hoy tal vez no salimos perfectos, pero seguimos teniendo algo precioso en las manos.',
        'Si nos toca respirar, tomar un café aparte y volver a intentarlo un poco después, lo hacemos. Lo que no quiero es que un momento tenso nos convenza de que no nos queremos bien.',
        'Cuando leas esto, mándame aunque sea una señal pequeña —un sticker, un "ya estoy más tranquila" o un abrazo— y retomamos desde el cariño.',
      ],
      affirmation: 'Siempre prefiero arreglarlo contigo antes que perderlo.',
      signature: 'Del mismo lado, siempre.',
    },
  ],
}

// =====================================================================
//  GALERÍA POLAROID — Sección "Galería"
//  Solo incluye la foto real de Nina y espacios en blanco para ir llenando.
// =====================================================================
export const POLAROIDS = [
  {
    id: 'p1',
    image: `${BASE}assets/fotos/nina.jpeg`,
    filmCode: 'FRAME 01',
    title: 'Nina',
    date: 'Nuestro inicio',
    location: 'Una historia',
    tilt: -1.8,
    backNote: 'El primer mensaje que te mandé fue diciéndote "qué bonito" respondiendo una historia de Nina.',
    palette: ['#4a382c', '#8c6b53', '#f09a59'],
    favorite: true,
    isEmpty: false,
  },
  {
    id: 'p2',
    image: '',
    filmCode: 'FRAME 02',
    title: '',
    date: '',
    location: '',
    tilt: 1.5,
    backNote: '',
    palette: ['#3d251b', '#8d4c2c', '#e6a15c'],
    favorite: false,
    isEmpty: true,
  },
  {
    id: 'p3',
    image: '',
    filmCode: 'FRAME 03',
    title: '',
    date: '',
    location: '',
    tilt: -1.2,
    backNote: '',
    palette: ['#2b1e1c', '#9e472a', '#d8b46a'],
    favorite: false,
    isEmpty: true,
  },
  {
    id: 'p4',
    image: '',
    filmCode: 'FRAME 04',
    title: '',
    date: '',
    location: '',
    tilt: 2.0,
    backNote: '',
    palette: ['#3b2416', '#7c4d2e', '#f0b27a'],
    favorite: false,
    isEmpty: true,
  },
  {
    id: 'p5',
    image: '',
    filmCode: 'FRAME 05',
    title: '',
    date: '',
    location: '',
    tilt: -1.9,
    backNote: '',
    palette: ['#381f24', '#a85232', '#f2a65a'],
    favorite: false,
    isEmpty: true,
  },
  {
    id: 'p6',
    image: '',
    filmCode: 'FRAME 06',
    title: '',
    date: '',
    location: '',
    tilt: 1.3,
    backNote: '',
    palette: ['#2c2119', '#6e4527', '#d8b46a'],
    favorite: false,
    isEmpty: true,
  },
  {
    id: 'p7',
    image: '',
    filmCode: 'FRAME 07',
    title: '',
    date: '',
    location: '',
    tilt: -1.4,
    backNote: '',
    palette: ['#4a3f5c', '#6e6385', '#e4a7c2'],
    favorite: false,
    isEmpty: true,
  },
  {
    id: 'p8',
    image: '',
    filmCode: 'FRAME 08',
    title: '',
    date: '',
    location: '',
    tilt: 1.7,
    backNote: '',
    palette: ['#1f3a4d', '#335970', '#f2c94c'],
    favorite: false,
    isEmpty: true,
  },
  {
    id: 'p9',
    image: '',
    filmCode: 'FRAME 09',
    title: '',
    date: '',
    location: '',
    tilt: -1.0,
    backNote: '',
    palette: ['#5e3c3c', '#8c5f5f', '#f3ddd0'],
    favorite: false,
    isEmpty: true,
  },
]

// =====================================================================
//  SECCIÓN CALMA — Promesas y cosas que quiero aprender contigo
// =====================================================================
export const PROMISES = [
  {
    id: 'pr1',
    title: 'Escucharte sin prisa',
    detail: 'Incluso cuando sea tarde o tenga mil cosas en la cabeza, guardar atención real para ti.',
  },
  {
    id: 'pr2',
    title: 'Cuidar tu descanso',
    detail: 'Recordarte tomar agua, dormir bien y no exigirte más de lo que el cuerpo aguanta.',
  },
  {
    id: 'pr3',
    title: 'Hablar claro antes de asumir',
    detail: 'No dejarte adivinando lo que pienso ni guardar silencio cuando algo me importa.',
  },
  {
    id: 'pr4',
    title: 'Celebrar tus logros pequeños y grandes',
    detail: 'Aplaudirte fuerte en cada paso, aunque tú digas que "no es para tanto".',
  },
  {
    id: 'pr5',
    title: 'Seguir siendo curioso por ti',
    detail: 'No dar por sentado que ya lo sé todo: seguir descubriéndote con el tiempo.',
  },
]

export const LEARNING_TOGETHER = [
  { id: 'lt1', label: 'A decir lo que necesitamos antes de que nos desborde', tag: 'Comunicación' },
  { id: 'lt2', label: 'A convertir un domingo aburrido en un recuerdo bonito', tag: 'Cotidiano' },
  { id: 'lt3', label: 'A cocinar algo nuevo mientras suena nuestra playlist', tag: 'Planes' },
  { id: 'lt4', label: 'A viajar sin estrés y perdernos un rato a propósito', tag: 'Aventura' },
  { id: 'lt5', label: 'A descansar sin culpa y hacer siestas épicas', tag: 'Calma' },
  { id: 'lt6', label: 'A amarnos mejor en cada etapa, sin prisa', tag: 'Siempre' },
]

// =====================================================================
//  MIXTAPE — Lista exacta de canciones en orden
// =====================================================================
export const MIXTAPE = [
  {
    id: 't01',
    title: 'i think about you all the time',
    artist: 'Deftones',
    mood: 'Nosotros',
    realm: 'home',
    duration: 'Track 01',
    note: 'Para quedarse pensando en ti con los audífonos puestos.',
    url: SITE_INFO.playlistUrl,
  },
  {
    id: 't02',
    title: 'Coming Up Roses',
    artist: 'Harry Styles',
    mood: 'Galería',
    realm: 'felices',
    duration: 'Track 02',
    note: 'Suave y luminosa, como los días bonitos contigo.',
    url: SITE_INFO.playlistUrl,
  },
  {
    id: 't03',
    title: 'Gone, Gone, Gone',
    artist: 'Phillip Phillips',
    mood: 'Cuando dudes',
    realm: 'dudas',
    duration: 'Track 03',
    note: 'Cuando necesites recordar que sigo aquí.',
    url: SITE_INFO.playlistUrl,
  },
  {
    id: 't04',
    title: 'big city blues',
    artist: 'Lil Peep, Cold Hart',
    mood: 'Nosotros',
    realm: 'home',
    duration: 'Track 04',
    note: 'Nuestro ambiente de noche tranquila y luces bajas.',
    url: SITE_INFO.playlistUrl,
  },
  {
    id: 't05',
    title: 'Dream Girl',
    artist: 'Crisaunt',
    mood: 'Galería',
    realm: 'felices',
    duration: 'Track 05',
    note: 'De esas que se quedan sonando en la cabeza todo el día.',
    url: SITE_INFO.playlistUrl,
  },
  {
    id: 't06',
    title: 'Star Shopping',
    artist: 'Lil Peep',
    mood: 'Nosotros',
    realm: 'home',
    duration: 'Track 06',
    note: 'Para mirar la noche despacio y no soltarte.',
    url: SITE_INFO.playlistUrl,
  },
  {
    id: 't07',
    title: 'IN YOUR EYES',
    artist: 'Snoh Aalegra',
    mood: 'Calma',
    realm: 'calma',
    duration: 'Track 07',
    note: 'Cálida, lenta y sin prisa.',
    url: SITE_INFO.playlistUrl,
  },
  {
    id: 't08',
    title: 'Loco (Tu Forma De Ser)',
    artist: 'Los Auténticos Decadentes',
    mood: 'Galería',
    realm: 'felices',
    duration: 'Track 08',
    note: 'Para reírnos y cantarla fuerte sin afinar.',
    url: SITE_INFO.playlistUrl,
  },
  {
    id: 't09',
    title: 'No One Noticed (Extended Spanish)',
    artist: 'The Marías',
    mood: 'Tregua',
    realm: 'tregua',
    duration: 'Track 09',
    note: 'Para bajar el ritmo cuando el día pesa.',
    url: SITE_INFO.playlistUrl,
  },
  {
    id: 't10',
    title: 'Fallingforyou',
    artist: 'The 1975',
    mood: 'Cuando dudes',
    realm: 'dudas',
    duration: 'Track 10',
    note: 'Honesta, directa y con el volumen bajito.',
    url: SITE_INFO.playlistUrl,
  },
  {
    id: 't11',
    title: 'Glue Song',
    artist: 'beabadoobee',
    mood: 'Calma',
    realm: 'calma',
    duration: 'Track 11',
    note: 'Para cerrar la cinta con una sonrisa.',
    url: SITE_INFO.playlistUrl,
  },
]

// =====================================================================
//  CIERRE NAVIDEÑO — Se muestra al final de "Nosotros"
// =====================================================================
export const CIERRE_NAVIDAD = `Gracias por todo, amor. Contigo hay una montaña rusa de emociones —alegría, enojo, tristeza y de todo un poco—, y aun así no me importa nada: te amo sin excusas y sin una sola duda. Por primera vez no dudo de lo que alguien siente por mí, y estar contigo es el mejor regalo de Navidad. Ojalá que haya muchísimas Navidades juntos, y cada vez mejores.

Feliz Navidad, amor.`
