import { parse as parseYaml } from 'yaml'
import { marked } from 'marked'
import siteData from '../../content/site.json'
import seccionesData from '../../content/secciones.json'
import serviciosData from '../../content/servicios.json'

/**
 * Todo el contenido vive en /content y se empaqueta en el build.
 * Archivos .md que empiezan con "_" (plantillas) se ignoran.
 */

export type Site = typeof siteData
export type Seccion = (typeof seccionesData)[number]
export interface Servicio {
  titulo: string
  imagen: string
  texto: string
  listaTitulo?: string
  lista?: string[]
}

export const site: Site = siteData
export const secciones: Seccion[] = seccionesData
export const servicios: Servicio[] = serviciosData

export interface Proyecto {
  slug: string
  titulo: string
  seccion: string
  ubicacion?: string
  superficie?: string
  cliente?: string
  tipologia?: string
  categoria?: string
  anio?: string
  imagen?: string
  destacado: boolean
  orden: number
  html: string
}

export interface Novedad {
  slug: string
  titulo: string
  fecha: string
  imagen?: string
  resumen?: string
  html: string
}

export interface Pagina {
  slug: string
  titulo: string
  borrador: boolean
  html: string
}

const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/

function parseMarkdown(raw: string) {
  const match = raw.match(FRONTMATTER)
  const data = (match ? parseYaml(match[1]) : null) as Record<string, unknown> | null
  const body = (match ? match[2] : raw).trim()
  return { data: data ?? {}, html: body ? marked.parse(body, { async: false }) : '' }
}

function load(files: Record<string, string>) {
  return Object.entries(files)
    .map(([path, raw]) => ({ slug: path.split('/').pop()!.replace(/\.md$/, ''), ...parseMarkdown(raw) }))
    .filter((f) => !f.slug.startsWith('_'))
}

/** Texto opcional: vacío o ausente => undefined. */
const opt = (v: unknown) => (v == null || String(v).trim() === '' ? undefined : String(v).trim())

const proyectoFiles = import.meta.glob('/content/proyectos/*.md', { query: '?raw', import: 'default', eager: true })
const novedadFiles = import.meta.glob('/content/novedades/*.md', { query: '?raw', import: 'default', eager: true })
const paginaFiles = import.meta.glob('/content/paginas/*.md', { query: '?raw', import: 'default', eager: true })

export const proyectos: Proyecto[] = load(proyectoFiles as Record<string, string>)
  .map(({ slug, data, html }) => ({
    slug,
    titulo: opt(data.titulo) ?? slug,
    seccion: opt(data.seccion) ?? '',
    ubicacion: opt(data.ubicacion),
    superficie: opt(data.superficie),
    cliente: opt(data.cliente),
    tipologia: opt(data.tipologia),
    categoria: opt(data.categoria),
    anio: opt(data.anio),
    imagen: opt(data.imagen),
    destacado: data.destacado === true,
    orden: Number(data.orden) || 999,
    html,
  }))
  .sort((a, b) => a.orden - b.orden || a.titulo.localeCompare(b.titulo))

export const novedades: Novedad[] = load(novedadFiles as Record<string, string>)
  .map(({ slug, data, html }) => ({
    slug,
    titulo: opt(data.titulo) ?? slug,
    fecha: (opt(data.fecha) ?? slug.match(/^\d{4}-\d{2}-\d{2}/)?.[0] ?? '').slice(0, 10),
    imagen: opt(data.imagen),
    resumen: opt(data.resumen),
    html,
  }))
  .sort((a, b) => b.fecha.localeCompare(a.fecha))

export const paginas: Pagina[] = load(paginaFiles as Record<string, string>).map(({ slug, data, html }) => ({
  slug,
  titulo: opt(data.titulo) ?? slug,
  borrador: data.borrador === true,
  html,
}))

export const paginaPublicada = (slug: string) => paginas.find((p) => p.slug === slug && !p.borrador)

export const seccionDe = (slug: string) => secciones.find((s) => s.slug === slug)

export const camposProyecto: [keyof Proyecto, string][] = [
  ['ubicacion', 'Ubicación'],
  ['superficie', 'Superficie'],
  ['cliente', 'Cliente'],
  ['tipologia', 'Tipología'],
  ['categoria', 'Categoría'],
  ['anio', 'Año'],
]

export function formatFecha(iso: string): string {
  const d = new Date(`${iso}T12:00:00`)
  if (!iso || Number.isNaN(d.getTime())) return iso
  return d.toLocaleDateString('es-UY', { day: 'numeric', month: 'long', year: 'numeric' })
}
