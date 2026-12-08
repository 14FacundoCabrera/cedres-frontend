import Revelar from '../components/Revelar'
import { Carrusel, TarjetaDestacada, usePageTitle } from '../components/ui'
import { NovedadesLista } from './Novedades'
import { proyectos, site } from '../lib/content'

export default function Home() {
  usePageTitle()
  const destacados = proyectos.filter((p) => p.destacado).slice(0, 3)

  return (
    <>
      <section className="bg-cedres-600 pb-6 pt-4">
        <div className="container-page">
          <Carrusel slides={site.slides} />
        </div>
      </section>

      {destacados.length > 0 && (
        <section className="py-14">
          <div className="container-page">
            <Revelar as="h2" className="titulo-seccion">
              Proyectos destacados
            </Revelar>
            <div className="mt-6 grid gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-14">
              {destacados.map((p, i) => (
                <Revelar key={p.slug} retraso={i * 120} className="flex">
                  <TarjetaDestacada proyecto={p} />
                </Revelar>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="pb-16">
        <div className="container-page">
          <h2 className="titulo-seccion">Novedades</h2>
          <NovedadesLista limite={3} />
        </div>
      </section>
    </>
  )
}
