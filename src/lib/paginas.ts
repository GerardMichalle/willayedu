import { DEMO_URL, EDITOR_URL } from './constants'

// Páginas de un solo tema, una por cada búsqueda que queremos ganar en Google ("control de asistencia", "editor pdf"...).
// Cada una sale como HTML propio al armar la web (ver scripts/prerender.mjs), con su título, descripción y canonical.
// Reglas de los textos: "institución" y "persona" (no limitar a lo escolar), sin punto final, sin punto y coma ni rayas largas,
// y solo lo que Willay ya hace de verdad (lo mismo que dicen la portada, el FAQ y la ficha de Google Play)

export interface Enlace {
  texto: string
  href: string
  externo?: boolean
}

export interface PaginaTema {
  ruta: string
  /** Nombre corto: miga de pan, etiqueta sobre el H1, pie de página y tarjetas de "También te puede interesar" */
  etiqueta: string
  /** Una línea para las tarjetas de páginas relacionadas */
  resumen: string
  titulo: string
  descripcion: string
  h1: string
  intro: string
  accion: Enlace
  secundaria: Enlace
  secciones: { h2: string; parrafos: string[] }[]
  preguntas: { pregunta: string; respuesta: string }[]
  relacionadas: string[]
  cierre: { titulo: string; texto: string; accion: Enlace }
  /** Qué producto describe, para los datos estructurados */
  producto: 'sistema' | 'editor'
}

const DEMOSTRACION: Enlace = { texto: 'Solicitar demostración', href: DEMO_URL, externo: true }
const CONOCER_SISTEMA: Enlace = { texto: 'Conocer el sistema', href: '/#plataforma' }

export const PAGINAS: PaginaTema[] = [
  {
    ruta: '/control-de-asistencia',
    etiqueta: 'Control de asistencia',
    resumen: 'Entradas, salidas y puntualidad en vivo, con reportes en Excel',
    titulo: 'Sistema de control de asistencia con QR y tarjeta | Willay',
    descripcion:
      'Registra entradas y salidas con código QR o tarjeta, mira la puntualidad en vivo y descarga reportes en Excel. Para instituciones de todo el Perú',
    h1: 'Sistema de control de asistencia para tu institución',
    intro:
      'Deja el registro en papel. Cada persona marca su entrada con tarjeta o código QR, Willay guarda la hora y la puntualidad, y la dirección ve la asistencia del día en vivo',
    accion: DEMOSTRACION,
    secundaria: CONOCER_SISTEMA,
    secciones: [
      {
        h2: 'Del cuaderno al registro digital',
        parrafos: [
          'Pasar lista a mano toma tiempo, se presta a errores y los reportes llegan tarde. Con Willay la asistencia queda registrada en el momento en que la persona llega, con su hora exacta',
          'Para empezar cargas a las personas y sus grupos, o los importas desde Excel, y cada una tiene su tarjeta o su código QR para marcar',
        ],
      },
      {
        h2: 'Entradas, salidas y puntualidad en un solo lugar',
        parrafos: [
          'Willay registra cada entrada y cada salida, y marca si la persona llegó a tiempo según el horario de tu institución',
          'El control en vivo muestra las entradas del día y quién acaba de llegar, y cada integrante del personal ve a su grupo en una sola pantalla',
        ],
      },
      {
        h2: 'Reportes en Excel listos para la dirección',
        parrafos: [
          'La asistencia y el padrón se descargan en Excel en segundos, para revisarlos o presentarlos cuando los necesites',
          'Cada cambio queda registrado con su autor, así el administrador puede revisar quién hizo qué y cuándo',
        ],
      },
      {
        h2: 'Con tarjeta o con código QR',
        parrafos: [
          'Puedes usar lectores RFID con tarjetas en la entrada, o registrar con un celular y la app Android de Willay, que escanea el código QR de cada persona',
          'Si no quieres comprar equipos para empezar, basta un celular Android',
        ],
      },
      {
        h2: 'Para instituciones de todo el Perú',
        parrafos: [
          'Willay funciona en línea, en el navegador y en la app Android, así que tu institución puede usarlo en Lima, en Arequipa o en cualquier región del país',
          'Sirve para instituciones educativas de cualquier tamaño, como jardines, institutos y centros educativos, que activan solo los módulos que necesitan',
        ],
      },
    ],
    preguntas: [
      {
        pregunta: '¿Funciona también para el personal o para empresas?',
        respuesta:
          'Hoy Willay registra la asistencia de los estudiantes, y la del personal y de empresas pequeñas está en desarrollo: escríbenos y te avisamos cuando esté lista',
      },
      {
        pregunta: '¿Se necesita comprar equipos especiales?',
        respuesta:
          'Solo si usas lectores RFID: los lectores y las tarjetas se coordinan en la implementación, y con un celular y la app Android también puedes escanear el código QR de cada persona',
      },
      {
        pregunta: '¿La información está protegida?',
        respuesta:
          'Sí, todo viaja cifrado (HTTPS), las contraseñas están cifradas, los datos de cada institución están aislados de los demás, el administrador puede revisar quién hizo cada cambio y Willay cumple la Ley N.° 29733 de Protección de Datos Personales del Perú',
      },
    ],
    relacionadas: ['/asistencia-con-codigo-qr', '/asistencia-con-tarjeta-rfid', '/avisos-al-instante'],
    cierre: {
      titulo: '¿Quieres verlo funcionando en tu institución?',
      texto: 'Te mostramos Willay con un ejemplo parecido al tuyo y vemos juntos qué módulos necesitas',
      accion: DEMOSTRACION,
    },
    producto: 'sistema',
  },
  {
    ruta: '/asistencia-con-codigo-qr',
    etiqueta: 'Asistencia con código QR',
    resumen: 'Registra con un celular Android, también sin internet',
    titulo: 'Control de asistencia con código QR en el celular | Willay',
    descripcion:
      'Registra la asistencia escaneando el código QR de cada persona con la app Android de Willay, un código tras otro y también sin internet',
    h1: 'Control de asistencia con código QR',
    intro:
      'Cada persona tiene su código QR y el personal lo escanea con la app Android de Willay. No necesitas comprar lectores para empezar, y el registro sigue funcionando aunque se corte el internet',
    accion: DEMOSTRACION,
    secundaria: { texto: 'Ver la app', href: '/#app' },
    secciones: [
      {
        h2: 'Cómo funciona el registro con QR',
        parrafos: [
          'Abres el escáner dentro de la app y apuntas al código. Willay lee un QR tras otro sin cerrarse, y cada lectura avisa con un pitido y una vibración si fue una entrada, una salida o una marcación',
          'La pantalla no se apaga mientras escaneas, el enfoque es automático y la linterna ayuda cuando hay poca luz',
        ],
      },
      {
        h2: 'Qué pasa si no hay internet',
        parrafos: [
          'Si se corta la conexión, las lecturas se guardan en el celular y se envían solas cuando vuelve el internet',
        ],
      },
      {
        h2: 'Una tarjeta digital en el celular',
        parrafos: [
          'Cada persona tiene en la app su tarjeta digital, con su código QR, que se renueva solo, y su historial de asistencia',
        ],
      },
      {
        h2: '¿Código QR o tarjeta RFID?',
        parrafos: [
          'El QR es la forma más simple de empezar, porque basta un celular Android. Si prefieres lectores fijos en la entrada, Willay también registra con tarjetas RFID',
        ],
      },
    ],
    preguntas: [
      {
        pregunta: '¿Qué celular necesito para escanear?',
        respuesta: 'Un celular Android con la app de Willay, que se descarga desde Google Play. La cuenta la crea tu institución',
      },
      {
        pregunta: '¿Funciona sin internet?',
        respuesta: 'Sí, las lecturas se guardan en el celular y se envían solas cuando vuelve la conexión',
      },
      {
        pregunta: '¿Cómo sé si se registró la entrada o la salida?',
        respuesta: 'Cada lectura lo avisa en la pantalla, con un pitido y una vibración: entrada, salida o marcación',
      },
    ],
    relacionadas: ['/control-de-asistencia', '/asistencia-con-tarjeta-rfid', '/avisos-al-instante'],
    cierre: {
      titulo: 'Empieza con el celular que ya tienes',
      texto: 'Te ayudamos a cargar a las personas y a dejar listo el registro con QR en tu institución',
      accion: DEMOSTRACION,
    },
    producto: 'sistema',
  },
  {
    ruta: '/asistencia-con-tarjeta-rfid',
    etiqueta: 'Asistencia con tarjeta RFID',
    resumen: 'Cada persona acerca su tarjeta y su entrada queda registrada',
    titulo: 'Control de asistencia con tarjeta RFID | Willay Edu',
    descripcion:
      'Cada persona acerca su tarjeta al lector y Willay registra su entrada con la hora y la puntualidad, y avisa al instante a quien debe enterarse',
    h1: 'Control de asistencia con tarjeta RFID',
    intro:
      'La persona acerca su tarjeta al lector y su entrada queda registrada con la hora y la puntualidad. Los lectores y las tarjetas se coordinan durante la implementación',
    accion: DEMOSTRACION,
    secundaria: CONOCER_SISTEMA,
    secciones: [
      {
        h2: 'Cómo funciona en la entrada de tu institución',
        parrafos: [
          'Cada persona tiene una tarjeta asociada a su perfil. Al acercarla al lector, Willay registra la entrada o la salida en ese momento',
          'La dirección lo ve en el control en vivo y el responsable recibe el aviso en su celular',
        ],
      },
      {
        h2: 'Qué equipos se necesitan',
        parrafos: [
          'Solo los lectores RFID y las tarjetas, que se coordinan contigo durante la implementación según las entradas de tu institución',
        ],
      },
      {
        h2: 'Si alguien olvida su tarjeta',
        parrafos: [
          'Puede marcar con el código QR de su tarjeta digital, que el personal escanea con la app Android de Willay',
        ],
      },
      {
        h2: '¿Tarjeta RFID o código QR?',
        parrafos: [
          'Las tarjetas sirven si quieres lectores fijos en la entrada, y el QR si prefieres empezar solo con un celular. Puedes elegir lo que mejor vaya con tu institución',
        ],
      },
    ],
    preguntas: [
      {
        pregunta: '¿Cómo se consiguen los lectores y las tarjetas?',
        respuesta: 'Se coordinan en la implementación, según las entradas y la cantidad de personas de tu institución',
      },
      {
        pregunta: '¿Se ve al momento quién llegó?',
        respuesta: 'Sí, cada entrada aparece en el control en vivo con su hora y su puntualidad',
      },
      {
        pregunta: '¿Puedo descargar la asistencia registrada con tarjeta?',
        respuesta: 'Sí, la asistencia se descarga en Excel en segundos, lista para la dirección',
      },
    ],
    relacionadas: ['/control-de-asistencia', '/asistencia-con-codigo-qr', '/avisos-al-instante'],
    cierre: {
      titulo: 'Conversemos sobre las entradas de tu institución',
      texto: 'Vemos cuántos lectores y tarjetas necesitas y cómo empezar',
      accion: DEMOSTRACION,
    },
    producto: 'sistema',
  },
  {
    ruta: '/avisos-al-instante',
    etiqueta: 'Avisos al instante',
    resumen: 'Cada entrada y salida avisa al celular del responsable',
    titulo: 'Avisos de asistencia al instante en el celular | Willay Edu',
    descripcion:
      'Cuando alguien entra o sale, su responsable recibe el aviso en el celular al instante. Envía comunicados con imagen y mira quién ya los leyó',
    h1: 'Avisos al instante de cada entrada y salida',
    intro:
      'Cuando una persona marca su entrada o su salida, su responsable recibe el aviso en el celular en ese momento. Y la institución envía comunicados con imagen y ve quién ya los leyó',
    accion: DEMOSTRACION,
    secundaria: CONOCER_SISTEMA,
    secciones: [
      {
        h2: 'Aviso de entrada y salida',
        parrafos: [
          'Apenas se registra una entrada o una salida, Willay envía la notificación a quien debe enterarse, con la hora exacta',
          'Así el responsable sabe al instante que la persona llegó, sin esperar a que alguien le cuente',
        ],
      },
      {
        h2: 'Comunicados con confirmación de lectura',
        parrafos: [
          'Envía comunicados a todos o a un grupo, también con imagen, y llegan como notificación al celular',
          'Willay te muestra quién ya los leyó, para que sepas a quién le falta enterarse',
        ],
      },
      {
        h2: 'Cada persona ve solo lo suyo',
        parrafos: [
          'Cada perfil ve solo lo que le corresponde: el responsable recibe los avisos de las personas a su cargo y no los de los demás',
        ],
      },
      {
        h2: 'En la app y en la web',
        parrafos: [
          'Los avisos llegan como notificación a la app Android de Willay, y todo se puede consultar también en willay.app desde cualquier navegador',
        ],
      },
    ],
    preguntas: [
      {
        pregunta: '¿Qué necesita el responsable para recibir los avisos?',
        respuesta: 'La app de Willay en su celular Android y la cuenta que le entrega la institución',
      },
      {
        pregunta: '¿Se puede enviar un comunicado solo a un grupo?',
        respuesta: 'Sí, puedes enviarlo a todos o a un grupo, y después ver quién ya lo leyó',
      },
      {
        pregunta: '¿Los comunicados pueden llevar imagen?',
        respuesta: 'Sí, el comunicado llega con su imagen, también en la notificación del celular',
      },
    ],
    relacionadas: ['/control-de-asistencia', '/asistencia-con-codigo-qr', '/asistencia-con-tarjeta-rfid'],
    cierre: {
      titulo: 'Que nadie se quede sin enterarse',
      texto: 'Te mostramos cómo llegan los avisos y los comunicados en un celular de verdad',
      accion: DEMOSTRACION,
    },
    producto: 'sistema',
  },
  {
    ruta: '/editor-pdf',
    etiqueta: 'Editor PDF',
    resumen: 'Corrige, firma, une y comprime tus PDF en el navegador',
    titulo: 'Editor PDF en línea gratis | Willay Editor',
    descripcion:
      'Corrige el texto de un PDF haciendo clic, fírmalo, compara versiones, une, comprime y protege archivos en el navegador. Gratis para empezar y sin instalar nada',
    h1: 'Editor PDF en línea para corregir, firmar y unir tus documentos',
    intro:
      'Willay Editor funciona en el navegador, sin instalar nada. Corriges un PDF haciendo clic sobre el texto, lo firmas, comparas dos versiones y también unes, comprimes o proteges tus archivos',
    accion: { texto: 'Abrir Willay Editor', href: EDITOR_URL, externo: true },
    secundaria: { texto: 'Verlo en acción', href: '/#editor' },
    secciones: [
      {
        h2: 'Corrige el texto de un PDF haciendo clic',
        parrafos: [
          'Abres tu PDF, haces clic sobre lo que quieres cambiar y escribes encima, como en un documento de texto',
          'Sirve para corregir una constancia, un contrato o cualquier documento sin tener que buscar el archivo original',
        ],
      },
      {
        h2: 'Firma tus PDF en línea',
        parrafos: ['Dibuja tu firma, llévala hasta su línea en el documento y descarga el PDF firmado'],
      },
      {
        h2: 'Compara dos versiones',
        parrafos: ['Pones dos versiones de un documento y Willay Editor te muestra qué cambió: montos, fechas y textos'],
      },
      {
        h2: 'Une, divide, comprime y protege',
        parrafos: [
          'Junta varios PDF en uno, sepáralos, baja su peso o protégelos. También puedes resaltar lo importante y convertir tus documentos',
        ],
      },
      {
        h2: 'Trabajos en APA 7 con sus citas',
        parrafos: [
          'Elige la plantilla APA 7, escribe tu portada y tu texto, y una guía revisa los márgenes, la letra y las citas',
          'Buscas un artículo, colocas su cita en el texto y la lista de referencias se escribe sola, en APA 7 o IEEE',
        ],
      },
      {
        h2: 'Tus archivos no salen de tu equipo',
        parrafos: ['Los documentos se procesan en tu propio navegador, así que no se suben a ningún servidor'],
      },
    ],
    preguntas: [
      {
        pregunta: '¿Willay Editor es gratis?',
        respuesta:
          'Sí, funciona en el navegador sin instalar nada y descargas 7 documentos al mes sin marca de agua. Tus archivos no salen de tu equipo',
      },
      {
        pregunta: '¿Necesito instalar algo?',
        respuesta: 'No, se abre en el navegador de tu computadora o de tu celular',
      },
      {
        pregunta: '¿Qué es Max AI?',
        respuesta:
          'Es el asistente que llegará muy pronto a Willay Editor: le pides un cambio con tus palabras y ves cómo lo hace en tu documento',
      },
    ],
    relacionadas: ['/control-de-asistencia', '/avisos-al-instante'],
    cierre: {
      titulo: 'Abre tu PDF y empieza',
      texto: 'Sin instalar nada y con tus archivos siempre en tu equipo',
      accion: { texto: 'Abrir Willay Editor', href: EDITOR_URL, externo: true },
    },
    producto: 'editor',
  },
]

export const PAGINAS_POR_RUTA: Record<string, PaginaTema> = Object.fromEntries(PAGINAS.map((p) => [p.ruta, p]))
