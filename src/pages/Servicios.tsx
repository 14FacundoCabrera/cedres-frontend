import Icon from '../components/Icon'
import { CtaBand, PageHero, usePageTitle } from '../components/ui'
import { services } from '../lib/content'

const steps = [
  { title: 'Relevamiento', text: 'Visitamos el sitio y entendemos la necesidad productiva.' },
  { title: 'Proyecto', text: 'Ingeniería, presupuesto y cronograma detallados.' },
  { title: 'Obra', text: 'Ejecución con dirección técnica y control de calidad.' },
  { title: 'Entrega', text: 'Puesta en marcha, documentación y seguimiento.' },
]

export default function Servicios() {
  usePageTitle('Servicios')
  return (
    <>
      <PageHero
        eyebrow="Servicios"
        title="Del proyecto a la puesta en marcha"
        text="Podemos encargarnos de una etapa o del proyecto completo, llave en mano."
      />

      <section className="py-24">
        <div className="container-page space-y-6">
          {services.map((s, i) => (
            <article
              key={s.slug}
              id={s.slug}
              className="grid scroll-mt-28 gap-8 rounded-sm border border-steel-200 p-8 md:grid-cols-[auto_1fr_1fr] md:p-10"
            >
              <div className="flex items-start gap-4 md:flex-col">
                <span className="grid size-16 place-items-center bg-ink-900 text-wheat-400">
                  <Icon name={s.icon} className="size-9" />
                </span>
                <span className="font-display text-3xl font-bold text-steel-200">0{i + 1}</span>
              </div>
              <div>
                <h2 className="text-3xl font-bold uppercase">{s.title}</h2>
                <p className="mt-3 text-lg text-steel-500">{s.summary}</p>
              </div>
              <ul className="space-y-2.5">
                {s.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Icon name="check" className="mt-0.5 size-5 shrink-0 text-wheat-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-ink-900 py-24 text-white">
        <div className="container-page">
          <p className="eyebrow">Metodología</p>
          <h2 className="mt-3 text-4xl font-bold uppercase sm:text-5xl">Cómo trabajamos</h2>
          <ol className="mt-14 grid gap-10 md:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="relative border-t-2 border-wheat-500 pt-6">
                <span className="font-display text-6xl font-bold text-white/10">{i + 1}</span>
                <h3 className="mt-2 text-2xl font-bold uppercase">{s.title}</h3>
                <p className="mt-2 text-steel-400">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand title="Pedí tu presupuesto">Respondemos dentro de las 48 horas hábiles.</CtaBand>
    </>
  )
}
