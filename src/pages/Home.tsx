import { Link } from 'react-router-dom'
import Cover from '../components/Cover'
import Icon from '../components/Icon'
import { CtaBand, PostCard, ProjectCard, SectionHeading, usePageTitle } from '../components/ui'
import { posts, projects, services, site } from '../lib/content'

export default function Home() {
  usePageTitle()
  const featured = projects.filter((p) => p.featured).slice(0, 3)
  const shown = featured.length ? featured : projects.slice(0, 3)

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[92vh] items-end overflow-hidden bg-ink-950 text-white">
        <div className="absolute inset-0 opacity-60">
          <Cover alt="" seed="cedres-hero-1" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/70 to-ink-950/30" />
        <div className="container-page relative pb-20 pt-40 sm:pb-28">
          <p className="eyebrow">{site.tagline}</p>
          <h1 className="mt-4 max-w-4xl text-5xl font-bold uppercase leading-[0.95] sm:text-7xl">{site.heroTitle}</h1>
          <p className="mt-6 max-w-2xl text-lg text-steel-200 sm:text-xl">{site.heroText}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/proyectos" className="btn-primary">
              Ver proyectos <Icon name="arrow" className="size-5" />
            </Link>
            <Link to="/contacto" className="btn-ghost">
              Pedir presupuesto
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-ink-900">
        <dl className="container-page grid grid-cols-2 divide-white/10 py-10 md:grid-cols-4 md:divide-x">
          {site.stats.map((s) => (
            <div key={s.label} className="px-4 py-4 text-center">
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-5xl font-bold text-wheat-400">{s.value}</dd>
              <dd className="mt-1 text-sm uppercase tracking-wider text-steel-400">{s.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Servicios */}
      <section className="bg-steel-100 py-24">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="Qué hacemos" title="Servicios" text="Un solo equipo para el proyecto completo: ingeniería, gestión y obra." />
            <Link to="/servicios" className="btn-dark self-start md:self-auto">
              Todos los servicios
            </Link>
          </div>
          <div className="mt-14 grid gap-px overflow-hidden rounded-sm bg-steel-200 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Link key={s.slug} to={`/servicios#${s.slug}`} className="group bg-white p-8 transition-colors hover:bg-ink-900">
                <Icon name={s.icon} className="size-11 text-wheat-500" />
                <h3 className="mt-5 text-2xl font-bold uppercase text-ink-900 group-hover:text-white">{s.title}</h3>
                <p className="mt-3 text-steel-500 group-hover:text-steel-400">{s.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Empresa */}
      <section className="py-24">
        <div className="container-page grid items-center gap-14 lg:grid-cols-2">
          <div className="relative">
            <div className="aspect-[4/3] overflow-hidden rounded-sm">
              <Cover alt="Obra de Cedres" seed="cedres-about" />
            </div>
            <div className="absolute -bottom-6 -right-2 bg-wheat-500 p-6 sm:-right-6">
              <p className="font-display text-5xl font-bold text-ink-950">{site.stats[0].value}</p>
              <p className="text-sm font-semibold uppercase tracking-wider text-ink-900">{site.stats[0].label}</p>
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="La empresa" title={site.about.title} />
            <p className="mt-6 text-lg text-steel-500">{site.about.paragraphs[0]}</p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {site.values.map((v) => (
                <li key={v.title} className="flex gap-3">
                  <Icon name="check" className="mt-0.5 size-6 shrink-0 text-field-600" />
                  <span>
                    <strong className="font-display text-lg uppercase">{v.title}</strong>
                    <span className="block text-sm text-steel-500">{v.text}</span>
                  </span>
                </li>
              ))}
            </ul>
            <Link to="/empresa" className="btn-dark mt-10">
              Conocé la empresa
            </Link>
          </div>
        </div>
      </section>

      {/* Proyectos */}
      <section className="bg-ink-900 py-24">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="Obras" title="Proyectos destacados" light />
            <Link to="/proyectos" className="btn-ghost self-start md:self-auto">
              Ver todos
            </Link>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {shown.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Novedades */}
      {posts.length > 0 && (
        <section className="py-24">
          <div className="container-page">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionHeading eyebrow="Novedades" title="Últimas noticias" />
              <Link to="/novedades" className="btn-dark self-start md:self-auto">
                Ver novedades
              </Link>
            </div>
            <div className="mt-14 grid gap-8 md:grid-cols-3">
              {posts.slice(0, 3).map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand title="¿Tenés un proyecto en mente?">Contanos qué necesitás y te enviamos una propuesta técnica y económica.</CtaBand>
    </>
  )
}
