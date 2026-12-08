import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Proyecto } from '../lib/content'
import { camposProyecto, formatFecha, novedades, seccionDe } from '../lib/content'

export function usePageTitle(titulo?: string) {
  useEffect(() => {
    document.title = titulo ? `${titulo} | Cedres` : 'Cedres'
  }, [titulo])
}

/** Imagen del proyecto; si no tiene, un bloque neutro con el isotipo. */
export function ImagenProyecto({ proyecto, className = '' }: { proyecto: Proyecto; className?: string }) {
  if (proyecto.imagen) {
    return <img src={proyecto.imagen} alt={proyecto.titulo} loading="lazy" className={`h-full w-full object-cover ${className}`} />
  }
  return (
    <div className={`grid h-full w-full place-items-center bg-neutral-200 ${className}`} aria-hidden="true">
      <img src="/images/marca/isotipo.png" alt="" className="size-12 opacity-40 mix-blend-multiply grayscale" />
    </div>
  )
}

export function FichaProyecto({ proyecto, claro = false }: { proyecto: Proyecto; claro?: boolean }) {
  const filas = camposProyecto.filter(([k]) => proyecto[k])
  if (!filas.length) return null
  return (
    <dl className={`space-y-0.5 text-sm ${claro ? 'text-white/90' : 'text-neutral-500'}`}>
      {filas.map(([k, label]) => (
        <div key={k}>
          <dt className="inline">{label}: </dt>
          <dd className="inline">{String(proyecto[k])}</dd>
        </div>
      ))}
    </dl>
  )
}

/** Tarjeta grande de "Proyectos destacados" (portada). */
export function TarjetaDestacada({ proyecto }: { proyecto: Proyecto }) {
  return (
    <Link to={`/proyectos/${proyecto.slug}`} className="group flex w-full flex-col overflow-hidden bg-cedres-700 shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="aspect-[515/330] overflow-hidden">
        <ImagenProyecto proyecto={proyecto} className="transition-transform duration-500 group-hover:scale-105" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm font-bold text-cedres-300">{seccionDe(proyecto.seccion)?.titulo}</p>
        <h3 className="mt-2 text-2xl font-bold text-white sm:text-[1.75rem]">{proyecto.titulo}</h3>
        <div className="mt-3 flex-1">
          <FichaProyecto proyecto={proyecto} claro />
        </div>
        <span className="mt-4 text-sm font-bold text-white group-hover:underline">+ ampliar proyecto</span>
      </div>
    </Link>
  )
}

/** Fila de "Otros proyectos" (páginas de sección). */
export function FilaProyecto({ proyecto }: { proyecto: Proyecto }) {
  return (
    <Link to={`/proyectos/${proyecto.slug}`} className="group grid bg-gris-100 transition-colors hover:bg-cedres-50 sm:grid-cols-[300px_1fr]">
      <div className="aspect-[300/190] overflow-hidden">
        <ImagenProyecto proyecto={proyecto} className="transition-transform duration-500 group-hover:scale-105" />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-bold text-cedres-600">{proyecto.titulo}</h3>
        <div className="mt-1">
          <FichaProyecto proyecto={proyecto} />
        </div>
        <span className="mt-2 inline-block text-sm font-bold text-neutral-600 group-hover:text-cedres-600">+ ampliar proyecto</span>
      </div>
    </Link>
  )
}

export function NovedadesLateral() {
  return (
    <aside>
      <h2 className="titulo-seccion">Novedades</h2>
      {novedades.length > 0 && (
        <ul className="mt-5 space-y-5">
          {novedades.slice(0, 5).map((n) => (
            <li key={n.slug}>
              <Link to={`/novedades/${n.slug}`} className="group block">
                <time dateTime={n.fecha} className="text-xs uppercase tracking-wide text-neutral-500">
                  {formatFecha(n.fecha)}
                </time>
                <p className="font-bold text-cedres-600 group-hover:underline">{n.titulo}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </aside>
  )
}

export interface Slide {
  titulo: string
  texto?: string
  imagen: string
}

/** Carrusel simple con puntos, como el del sitio actual. */
export function Carrusel({ slides, compacto = false }: { slides: Slide[]; compacto?: boolean }) {
  const [i, setI] = useState(0)
  const total = slides.length

  useEffect(() => {
    if (total < 2) return
    const t = setInterval(() => setI((n) => (n + 1) % total), 6000)
    return () => clearInterval(t)
  }, [total])

  if (!total) return null
  const s = slides[i]

  return (
    <div>
      <div className="relative overflow-hidden bg-white shadow-lg">
        <img key={s.imagen} src={s.imagen} alt={s.titulo} className="animar-aparecer block h-auto w-full" />
        {compacto ? (
          <p className="absolute bottom-2 left-2 right-2 max-w-[75%] bg-white px-4 py-2 text-lg font-bold text-cedres-600 sm:bottom-3">
            {s.titulo}
          </p>
        ) : (
          <div className="px-6 pb-6 pt-2">
            <h2 className="text-xl font-bold text-cedres-600 sm:text-2xl">{s.titulo}</h2>
            {s.texto && <p className="mt-1 max-w-4xl text-sm text-neutral-600">{s.texto}</p>}
          </div>
        )}
      </div>
      {total > 1 && (
        <div className="mt-3 flex justify-center gap-2">
          {slides.map((sl, n) => (
            <button
              key={sl.titulo + n}
              type="button"
              aria-label={`Ver ${sl.titulo}`}
              aria-current={n === i}
              onClick={() => setI(n)}
              className={`size-3 rounded-full transition-colors ${n === i ? 'bg-white' : 'bg-white/40'}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export function Prosa({ html }: { html: string }) {
  return <div className="prose max-w-none prose-a:text-cedres-600 prose-headings:text-cedres-700" dangerouslySetInnerHTML={{ __html: html }} />
}

export function CabeceraAzul({ titulo, texto }: { titulo: string; texto?: string }) {
  return (
    <section className="bg-cedres-600 text-white">
      <div className="container-page pb-16 pt-10">
        <h1 className="text-3xl font-bold sm:text-4xl">{titulo}</h1>
        {texto && <p className="mt-3 max-w-4xl text-[0.95rem] leading-relaxed text-white/90">{texto}</p>}
      </div>
    </section>
  )
}
