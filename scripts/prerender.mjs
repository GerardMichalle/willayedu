// Después de "vite build": escribe el HTML de cada página pública con su texto, su título, su descripción, su canonical
// y sus datos estructurados (src/lib/seo.ts), para que Google y las redes lo lean sin ejecutar JavaScript.
// En el navegador React vuelve a dibujar la misma página encima, así que todo sigue funcionando igual.
// Archivos: dist/index.html (inicio), dist/<ruta>.html (Vercel los sirve sin el .html por "cleanUrls"),
// dist/shell.html (sin contenido, para /admin/encuesta) y dist/sitemap.xml
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

// React en modo producción, como en el navegador (y sin los avisos de desarrollo)
process.env.NODE_ENV = 'production'

const raiz = resolve(fileURLToPath(new URL('..', import.meta.url)))
const dist = resolve(raiz, 'dist')
const servidor = resolve(raiz, 'dist-ssr', 'entry-server.js')
const { render, RUTAS_PUBLICAS, cabezaHtml } = await import(pathToFileURL(servidor).href)

const plantilla = readFileSync(resolve(dist, 'index.html'), 'utf8')
const MARCAS = /<!--cabeza-->[\s\S]*?<!--\/cabeza-->/
const RAIZ_VACIA = '<div id="root"></div>'
if (!MARCAS.test(plantilla) || !plantilla.includes(RAIZ_VACIA)) {
  throw new Error('index.html ya no tiene las marcas <!--cabeza--> o <div id="root"></div>: revisa la plantilla')
}

const archivo = (ruta) => (ruta === '/' ? 'index.html' : `${ruta.slice(1)}.html`)

for (const ruta of RUTAS_PUBLICAS) {
  const contenido = render(ruta)
  const html = plantilla.replace(MARCAS, cabezaHtml(ruta)).replace(RAIZ_VACIA, `<div id="root">${contenido}</div>`)
  writeFileSync(resolve(dist, archivo(ruta)), html)
  console.log(`  ${ruta.padEnd(30)} ${archivo(ruta)}  ${(html.length / 1024).toFixed(0)} KB`)
}

// /admin/encuesta: la misma app, sin contenido previo y fuera de Google
writeFileSync(
  resolve(dist, 'shell.html'),
  plantilla.replace(MARCAS, '<title>Willay Edu</title>\n    <meta name="robots" content="noindex" />'),
)

const urls = RUTAS_PUBLICAS.map((r) => `  <url><loc>https://willayedu.com${r === '/' ? '/' : r}</loc></url>`).join('\n')
writeFileSync(
  resolve(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
)

rmSync(resolve(raiz, 'dist-ssr'), { recursive: true, force: true })
console.log(`  ${RUTAS_PUBLICAS.length} páginas, shell.html y sitemap.xml listos`)
