import { Link, useParams } from 'react-router-dom'
import { CabeceraAzul, NovedadesLateral, Prosa, usePageTitle } from '../components/ui'
import { formatFecha, novedades } from '../lib/content'
import NotFound from './NotFound'

export function NovedadesLista({ limite }: { limite?: number }) {
  const lista = limite ? novedades.slice(0, limite) : novedades
  if (!lista.length) return null
  return (
    <div className="mt-6 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      {lista.map((n) => (
        <Link key={n.slug} to={`/novedades/${n.slug}`} className="group flex flex-col bg-gris-100 transition-colors hover:bg-cedres-50">
          {n.imagen && <img src={n.imagen} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover" />}
          <div className="p-5">
            <time dateTime={n.fecha} className="text-xs uppercase tracking-wide text-neutral-500">
              {formatFecha(n.fecha)}
            </time>
            <h3 className="mt-1 text-lg font-bold text-cedres-600">{n.titulo}</h3>
            {n.resumen && <p className="mt-2 text-sm text-neutral-600">{n.resumen}</p>}
            <span className="mt-3 inline-block text-sm font-bold text-neutral-600 group-hover:text-cedres-600">+ leer más</span>
          </div>
        </Link>
      ))}
    </div>
  )
}

export default function Novedades() {
  usePageTitle('Novedades')
  return (
    <>
      <CabeceraAzul titulo="Novedades" />
      <div className="container-page py-12">
        {novedades.length ? <NovedadesLista /> : <p className="text-neutral-500">Todavía no hay novedades publicadas.</p>}
      </div>
    </>
  )
}

export function Novedad() {
  const { slug } = useParams()
  const n = novedades.find((x) => x.slug === slug)
  usePageTitle(n?.titulo ?? 'Novedad no encontrada')
  if (!n) return <NotFound />
  return (
    <>
      <section className="bg-cedres-600 text-white">
        <div className="container-page pb-10 pt-8">
          <Link to="/novedades" className="text-sm font-bold text-cedres-300 hover:text-white">
            ← Novedades
          </Link>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">{n.titulo}</h1>
          <time dateTime={n.fecha} className="mt-2 block text-sm text-white/80">
            {formatFecha(n.fecha)}
          </time>
        </div>
      </section>
      <div className="container-page grid gap-12 py-12 lg:grid-cols-[1fr_320px]">
        <article>
          {n.imagen && <img src={n.imagen} alt="" className="mb-8 w-full shadow-lg" />}
          <Prosa html={n.html} />
        </article>
        <NovedadesLateral />
      </div>
    </>
  )
}
