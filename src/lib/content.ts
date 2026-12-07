import { parse as parseYaml } from 'yaml'
import { marked } from 'marked'
import siteData from '../../content/site.json'
import servicesData from '../../content/services.json'

/**
 * Contenido estático.
 * - content/site.json        datos generales de la empresa
 * - content/services.json    servicios
 * - content/proyectos/*.md   un archivo por obra
 * - content/novedades/*.md   un archivo por publicación
 * Vite empaqueta todos los archivos en build: agregar un .md y hacer deploy alcanza.
 */

export type Site = typeof siteData
export type Service = (typeof servicesData)[number]

export const site: Site = siteData
export const services: Service[] = servicesData

export interface Project {
  slug: string
  title: string
  client?: string
  location: string
  department: string
  category: string
  year: number
  featured: boolean
  cover?: string
  excerpt: string
  html: string
}

export interface Post {
  slug: string
  title: string
  date: string
  author?: string
  tags: string[]
  cover?: string
  excerpt: string
  html: string
}

const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/

function parseMarkdown(raw: string): { data: Record<string, unknown>; html: string } {
  const match = raw.match(FRONTMATTER)
  const data = match ? ((parseYaml(match[1]) as Record<string, unknown>) ?? {}) : {}
  const body = match ? match[2] : raw
  return { data, html: marked.parse(body, { async: false }) }
}

function slugFromPath(path: string): string {
  return path.split('/').pop()!.replace(/\.md$/, '')
}

const str = (v: unknown, fallback = '') => (v == null ? fallback : String(v))

const projectFiles = import.meta.glob('/content/proyectos/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

const postFiles = import.meta.glob('/content/novedades/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

export const projects: Project[] = Object.entries(projectFiles)
  .map(([path, raw]) => {
    const { data, html } = parseMarkdown(raw)
    return {
      slug: slugFromPath(path),
      title: str(data.title, slugFromPath(path)),
      client: data.client ? str(data.client) : undefined,
      location: str(data.location),
      department: str(data.department),
      category: str(data.category, 'Otros'),
      year: Number(data.year) || 0,
      featured: Boolean(data.featured),
      cover: data.cover ? str(data.cover) : undefined,
      excerpt: str(data.excerpt),
      html,
    }
  })
  .sort((a, b) => b.year - a.year || a.title.localeCompare(b.title))

export const posts: Post[] = Object.entries(postFiles)
  .map(([path, raw]) => {
    const { data, html } = parseMarkdown(raw)
    // Fecha: frontmatter "date" o prefijo YYYY-MM-DD del nombre del archivo.
    const fromName = slugFromPath(path).match(/^\d{4}-\d{2}-\d{2}/)?.[0] ?? ''
    const tags = Array.isArray(data.tags) ? data.tags.map((t) => str(t)) : []
    return {
      slug: slugFromPath(path),
      title: str(data.title, slugFromPath(path)),
      date: str(data.date, fromName).slice(0, 10),
      author: data.author ? str(data.author) : undefined,
      tags,
      cover: data.cover ? str(data.cover) : undefined,
      excerpt: str(data.excerpt),
      html,
    }
  })
  .sort((a, b) => b.date.localeCompare(a.date))

export const projectCategories = [...new Set(projects.map((p) => p.category))]

export function formatDate(iso: string): string {
  if (!iso) return ''
  const d = new Date(`${iso}T12:00:00`)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleDateString('es-UY', { day: 'numeric', month: 'long', year: 'numeric' })
}
