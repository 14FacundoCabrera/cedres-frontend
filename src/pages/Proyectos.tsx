import { useSearchParams } from 'react-router-dom'
import { CtaBand, PageHero, ProjectCard, usePageTitle } from '../components/ui'
import { projectCategories, projects } from '../lib/content'

export default function Proyectos() {
  usePageTitle('Proyectos')
  const [params, setParams] = useSearchParams()
  const active = params.get('categoria') ?? ''
  const list = active ? projects.filter((p) => p.category === active) : projects

  const filters = ['', ...projectCategories]

  return (
    <>
      <PageHero
        eyebrow="Proyectos"
        title="Obras que hablan por nosotros"
        text="Plantas de acopio, silos, galpones y plantas de ración en distintos puntos del país."
      />

      <section className="py-20">
        <div className="container-page">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoría">
            {filters.map((c) => (
              <button
                key={c || 'todas'}
                type="button"
                aria-pressed={active === c}
                onClick={() => setParams(c ? { categoria: c } : {}, { replace: true })}
                className={`rounded-sm px-4 py-2 font-display text-lg uppercase tracking-wider transition-colors ${
                  active === c ? 'bg-ink-900 text-white' : 'bg-steel-100 text-ink-800 hover:bg-steel-200'
                }`}
              >
                {c || 'Todas'}
              </button>
            ))}
          </div>

          <p className="mt-6 text-sm text-steel-500" aria-live="polite">
            {list.length} {list.length === 1 ? 'proyecto' : 'proyectos'}
          </p>

          <div className="mt-6 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Tu próxima obra empieza acá" />
    </>
  )
}
