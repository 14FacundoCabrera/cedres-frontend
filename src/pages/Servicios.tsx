import Revelar from '../components/Revelar'
import { usePageTitle } from '../components/ui'
import { servicios } from '../lib/content'

export default function Servicios() {
  usePageTitle('Servicios')
  return (
    <section className="bg-cedres-600 text-white">
      <div className="container-page pb-20 pt-10">
        <h1 className="border-b border-white/20 pb-4 text-3xl font-bold sm:text-4xl">Servicios</h1>
        <div className="mt-6 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {servicios.map((s, i) => (
            <Revelar as="article" key={s.titulo} retraso={(i % 4) * 100}>
              <img src={s.imagen} alt="" loading="lazy" className="aspect-[370/242] w-full border-b-4 border-white object-cover" />
              <h2 className="mt-5 text-xl font-bold leading-tight">{s.titulo}</h2>
              <p className="mt-4 leading-relaxed text-white/90">{s.texto}</p>
              {s.lista && (
                <>
                  {s.listaTitulo && <p className="mt-5 font-bold">{s.listaTitulo}</p>}
                  <ul className="mt-3 space-y-4 text-white/90">
                    {s.lista.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </>
              )}
            </Revelar>
          ))}
        </div>
      </div>
    </section>
  )
}
