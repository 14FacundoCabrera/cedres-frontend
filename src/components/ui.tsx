import { useEffect, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { Post, Project } from '../lib/content'
import { formatDate, site } from '../lib/content'
import Cover from './Cover'
import Icon from './Icon'

export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${site.fullName}` : site.fullName
  }, [title])
}

export function PageHero({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <section className="relative overflow-hidden bg-ink-900 pb-16 pt-36 text-white sm:pb-20 sm:pt-40">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px]" />
      <div className="absolute bottom-0 left-0 h-1 w-full bg-wheat-500" />
      <div className="container-page relative">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-5xl font-bold uppercase sm:text-6xl">{title}</h1>
        {text && <p className="mt-5 max-w-2xl text-lg text-steel-200">{text}</p>}
      </div>
    </section>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  center = false,
  light = false,
}: {
  eyebrow: string
  title: string
  text?: string
  center?: boolean
  light?: boolean
}) {
  return (
    <div className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className={`mt-3 text-4xl font-bold uppercase sm:text-5xl ${light ? 'text-white' : 'text-ink-900'}`}>{title}</h2>
      {text && <p className={`mt-4 text-lg ${light ? 'text-steel-200' : 'text-steel-500'}`}>{text}</p>}
    </div>
  )
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      to={`/proyectos/${project.slug}`}
      className="group block overflow-hidden rounded-sm bg-white shadow-sm ring-1 ring-steel-200 transition hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Cover src={project.cover} alt={project.title} seed={project.slug} className="transition-transform duration-500 group-hover:scale-105" />
        <span className="absolute left-4 top-4 rounded-sm bg-wheat-500 px-2.5 py-1 font-display text-sm font-semibold uppercase tracking-wider text-ink-950">
          {project.category}
        </span>
      </div>
      <div className="p-6">
        <p className="flex items-center gap-1.5 text-sm text-steel-500">
          <Icon name="pin" className="size-4" />
          {project.location}, {project.department} · {project.year}
        </p>
        <h3 className="mt-2 text-2xl font-bold uppercase text-ink-900 group-hover:text-wheat-600">{project.title}</h3>
        <p className="mt-2 text-steel-500">{project.excerpt}</p>
      </div>
    </Link>
  )
}

export function PostCard({ post }: { post: Post }) {
  return (
    <Link to={`/novedades/${post.slug}`} className="group flex flex-col overflow-hidden rounded-sm bg-white ring-1 ring-steel-200 transition hover:shadow-xl">
      <div className="aspect-[16/9] overflow-hidden">
        <Cover src={post.cover} alt={post.title} seed={post.slug} className="transition-transform duration-500 group-hover:scale-105" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <time dateTime={post.date} className="text-sm font-medium uppercase tracking-wider text-wheat-600">
          {formatDate(post.date)}
        </time>
        <h3 className="mt-2 text-2xl font-bold uppercase leading-tight text-ink-900">{post.title}</h3>
        <p className="mt-3 flex-1 text-steel-500">{post.excerpt}</p>
        <span className="mt-5 inline-flex items-center gap-2 font-display font-semibold uppercase tracking-wider text-ink-900">
          Leer más <Icon name="arrow" className="size-5 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  )
}

export function CtaBand({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <section className="bg-wheat-500">
      <div className="container-page flex flex-col items-start justify-between gap-6 py-14 md:flex-row md:items-center">
        <div>
          <h2 className="text-4xl font-bold uppercase text-ink-950">{title}</h2>
          {children && <p className="mt-2 max-w-xl text-lg text-ink-800">{children}</p>}
        </div>
        <Link to="/contacto" className="btn-dark shrink-0">
          Contactanos <Icon name="arrow" className="size-5" />
        </Link>
      </div>
    </section>
  )
}

export function Prose({ html }: { html: string }) {
  return (
    <div
      className="prose prose-lg max-w-none prose-headings:font-display prose-headings:uppercase prose-a:text-wheat-600 prose-strong:text-ink-900"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
