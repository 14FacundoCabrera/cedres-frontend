import { Link, useParams } from 'react-router-dom'
import Cover from '../components/Cover'
import Icon from '../components/Icon'
import { CtaBand, ProjectCard, Prose, usePageTitle } from '../components/ui'
import { projects } from '../lib/content'
import NotFound from './NotFound'

export default function ProyectoDetalle() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)
  usePageTitle(project?.title ?? 'Proyecto no encontrado')
  if (!project) return <NotFound />

  const related = projects.filter((p) => p.slug !== project.slug && p.category === project.category).slice(0, 3)
  const facts = [
    ['Categoría', project.category],
    ['Ubicación', `${project.location}, ${project.department}`],
    ['Año', String(project.year || '—')],
    ...(project.client ? [['Cliente', project.client]] : []),
  ]

  return (
    <>
      <section className="relative h-[60vh] min-h-[420px] overflow-hidden bg-ink-950">
        <div className="absolute inset-0 opacity-70">
          <Cover src={project.cover} alt={project.title} seed={project.slug} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 to-transparent" />
        <div className="container-page relative flex h-full flex-col justify-end pb-14 text-white">
          <Link to="/proyectos" className="mb-6 inline-flex items-center gap-2 text-sm uppercase tracking-wider text-steel-200 hover:text-white">
            <Icon name="arrow" className="size-4 rotate-180" /> Proyectos
          </Link>
          <p className="eyebrow">{project.category}</p>
          <h1 className="mt-2 max-w-4xl text-5xl font-bold uppercase sm:text-6xl">{project.title}</h1>
        </div>
      </section>

      <section className="py-20">
        <div className="container-page grid gap-14 lg:grid-cols-[1fr_320px]">
          <div>
            <p className="text-xl text-steel-500">{project.excerpt}</p>
            <div className="mt-8">
              <Prose html={project.html} />
            </div>
          </div>
          <aside className="h-fit bg-steel-100 p-8 lg:sticky lg:top-28">
            <h2 className="text-2xl font-bold uppercase">Ficha técnica</h2>
            <dl className="mt-6 divide-y divide-steel-200">
              {facts.map(([k, v]) => (
                <div key={k} className="py-3">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-steel-500">{k}</dt>
                  <dd className="mt-1 font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            <Link to="/contacto" className="btn-primary mt-6 w-full">
              Consultar
            </Link>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-steel-100 py-20">
          <div className="container-page">
            <h2 className="text-4xl font-bold uppercase">Proyectos similares</h2>
            <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand title="¿Necesitás una obra similar?" />
    </>
  )
}
