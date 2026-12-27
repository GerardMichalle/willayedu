import { PAGINAS } from './paginas'
import { EDITOR_URL, EMAIL, INSTAGRAM_URL, PLAY_STORE_URL, TIKTOK_URL, YOUTUBE_URL } from './constants'

// Lo que va en el <head> de cada página pública: título, descripción, canonical, Open Graph y datos estructurados (JSON-LD).
// scripts/prerender.mjs lo escribe en el HTML de cada ruta al armar la web, para que Google lo lea sin ejecutar nada

export const SITIO = 'https://willayedu.com'
const IMAGEN = `${SITIO}/og-image.jpg`

interface Cabeza {
  titulo: string
  descripcion: string
  /** Texto para compartir en redes, si es distinto de la descripción */
  social?: string
  jsonLd: object[]
}

const ORGANIZACION = {
  '@type': 'Organization',
  '@id': `${SITIO}/#organizacion`,
  name: 'Willay Edu',
  url: SITIO,
  logo: `${SITIO}/apple-touch-icon.png`,
  email: EMAIL,
  sameAs: [INSTAGRAM_URL, TIKTOK_URL, YOUTUBE_URL, PLAY_STORE_URL],
}

const SISTEMA = {
  '@type': 'SoftwareApplication',
  name: 'Willay',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web, Android',
  url: SITIO,
  installUrl: PLAY_STORE_URL,
  countriesSupported: 'PE',
  inLanguage: 'es',
  description:
    'Control de asistencia con código QR o tarjeta RFID, avisos al instante, comunicados y reportes en Excel para instituciones',
  publisher: { '@id': `${SITIO}/#organizacion` },
}

const EDITOR = {
  '@type': 'SoftwareApplication',
  name: 'Willay Editor',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  url: EDITOR_URL,
  inLanguage: 'es',
  description:
    'Editor PDF en línea: corrige el texto de un PDF, fírmalo, compara versiones, une, comprime y protege archivos en el navegador',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'PEN' },
  publisher: { '@id': `${SITIO}/#organizacion` },
}

const migas = (nombre: string, ruta: string) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITIO}/` },
    { '@type': 'ListItem', position: 2, name: nombre, item: `${SITIO}${ruta}` },
  ],
})

const CABEZAS: Record<string, Cabeza> = {
  '/': {
    titulo: 'Willay Edu | Control de asistencia y editor PDF en línea',
    descripcion:
      'Control de asistencia con código QR o tarjeta para tu institución, avisos al instante y reportes en Excel. Y Willay Editor para editar y firmar PDF en línea',
    social: 'Control de asistencia, avisos al instante y un editor PDF para tus documentos, en un solo lugar',
    jsonLd: [
      ORGANIZACION,
      { '@type': 'WebSite', '@id': `${SITIO}/#sitio`, name: 'Willay Edu', url: SITIO, inLanguage: 'es-PE', publisher: { '@id': `${SITIO}/#organizacion` } },
      SISTEMA,
      EDITOR,
    ],
  },
  '/politica-de-privacidad': {
    titulo: 'Política de privacidad | Willay Edu',
    descripcion:
      'Qué datos trata Willay, para qué los usa y cómo los protege, conforme a la Ley N.° 29733 de Protección de Datos Personales del Perú',
    jsonLd: [migas('Política de privacidad', '/politica-de-privacidad')],
  },
  '/terminos-y-condiciones': {
    titulo: 'Términos y condiciones | Willay Edu',
    descripcion: 'Las condiciones de uso de Willay, Willay Editor y Willay Academy',
    jsonLd: [migas('Términos y condiciones', '/terminos-y-condiciones')],
  },
  ...Object.fromEntries(
    PAGINAS.map((p) => [
      p.ruta,
      {
        titulo: p.titulo,
        descripcion: p.descripcion,
        jsonLd: [p.producto === 'editor' ? EDITOR : SISTEMA, migas(p.etiqueta, p.ruta)],
      },
    ]),
  ),
}

/** Las rutas que se generan como HTML y van en el sitemap, en este orden */
export const RUTAS_PUBLICAS = ['/', ...PAGINAS.map((p) => p.ruta), '/politica-de-privacidad', '/terminos-y-condiciones']

const atributo = (texto: string) =>
  texto.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Las etiquetas del <head> de una ruta pública, ya escritas en HTML */
export function cabezaHtml(ruta: string): string {
  const c = CABEZAS[ruta]
  if (!c) throw new Error(`La ruta ${ruta} no tiene título ni descripción en src/lib/seo.ts`)
  const url = ruta === '/' ? `${SITIO}/` : `${SITIO}${ruta}`
  const social = c.social ?? c.descripcion
  const datos = JSON.stringify({ '@context': 'https://schema.org', '@graph': c.jsonLd }).replace(/</g, '\\u003c')
  return [
    `<title>${atributo(c.titulo)}</title>`,
    `<meta name="description" content="${atributo(c.descripcion)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Willay Edu" />`,
    `<meta property="og:title" content="${atributo(c.titulo)}" />`,
    `<meta property="og:description" content="${atributo(social)}" />`,
    `<meta property="og:image" content="${IMAGEN}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:locale" content="es_PE" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${atributo(c.titulo)}" />`,
    `<meta name="twitter:description" content="${atributo(social)}" />`,
    `<meta name="twitter:image" content="${IMAGEN}" />`,
    `<script type="application/ld+json">${datos}</script>`,
  ].join('\n    ')
}
