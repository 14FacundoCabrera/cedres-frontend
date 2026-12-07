import Cover from '../components/Cover'
import { CtaBand, PageHero, SectionHeading, usePageTitle } from '../components/ui'
import { projects, site } from '../lib/content'

export default function Empresa() {
  usePageTitle('Empresa')
  const departments = [...new Set(projects.map((p) => p.department))]

  return (
    <>
      <PageHero eyebrow="La empresa" title="Ingeniería con los pies en la obra" text={site.tagline} />

      <section className="py-24">
        <div className="container-page grid gap-14 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <SectionHeading eyebrow="Quiénes somos" title={site.about.title} />
            <div className="mt-8 space-y-5 text-lg text-steel-500">
              {site.about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <div className="lg:col-span-2">
            <div className="aspect-[4/5] overflow-hidden rounded-sm">
              <Cover alt="Equipo de Cedres en obra" seed="cedres-empresa" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink-900 py-20">
        <dl className="container-page grid grid-cols-2 gap-8 md:grid-cols-4">
          {site.stats.map((s) => (
            <div key={s.label} className="border-l-2 border-wheat-500 pl-5">
              <dd className="font-display text-5xl font-bold text-white">{s.value}</dd>
              <dt className="mt-1 text-sm uppercase tracking-wider text-steel-400">{s.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-steel-100 py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Cómo trabajamos" title="Nuestros valores" center />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {site.values.map((v, i) => (
              <div key={v.title} className="bg-white p-8 shadow-sm">
                <span className="font-display text-5xl font-bold text-wheat-500">0{i + 1}</span>
                <h3 className="mt-4 text-2xl font-bold uppercase">{v.title}</h3>
                <p className="mt-2 text-steel-500">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {departments.length > 0 && (
        <section className="py-24">
          <div className="container-page">
            <SectionHeading eyebrow="Presencia" title="Obras en todo el país" text="Departamentos donde ejecutamos proyectos recientes." />
            <ul className="mt-10 flex flex-wrap gap-3">
              {departments.map((d) => (
                <li key={d} className="rounded-sm border border-steel-200 px-5 py-2.5 font-display text-xl uppercase tracking-wider">
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand title="Sumemos tu obra a la lista" />
    </>
  )
}
