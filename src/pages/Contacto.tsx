import { type FormEvent } from 'react'
import { CabeceraAzul, usePageTitle } from '../components/ui'
import { site } from '../lib/content'

/**
 * Sitio estático: el formulario abre el correo del visitante con la consulta armada.
 * Para recibir envíos sin abrir el correo, conectar un servicio de formularios.
 */
export default function Contacto() {
  usePageTitle('Contacto')

  function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const asunto = `Consulta web – ${f.get('nombre')}`
    const cuerpo = [`Nombre: ${f.get('nombre')}`, `Email: ${f.get('email')}`, `Teléfono: ${f.get('telefono') || '-'}`, '', String(f.get('mensaje') ?? '')].join('\n')
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`
  }

  const input = 'mt-1 w-full border border-neutral-300 bg-white px-3 py-2.5 outline-none focus:border-cedres-600 focus:ring-2 focus:ring-cedres-600/20'

  return (
    <>
      <CabeceraAzul titulo="Contacto" />
      <div className="container-page grid gap-12 py-12 lg:grid-cols-2">
        <div>
          <address className="not-italic text-lg leading-relaxed">
            {site.direccion}
            <br />
            <a href={`mailto:${site.email}`} className="font-bold text-cedres-600 hover:underline">
              {site.email}
            </a>
          </address>
          <div className="mt-6 aspect-[4/3] overflow-hidden border border-neutral-200">
            <iframe
              title="Ubicación de Cedres"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(site.direccion)}&z=15&output=embed`}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
        <form onSubmit={enviar} className="h-fit bg-gris-100 p-6 sm:p-8">
          <h2 className="text-xl font-bold text-cedres-600">Escribinos</h2>
          <div className="mt-5 space-y-4">
            <label className="block text-sm font-medium">
              Nombre *
              <input name="nombre" required autoComplete="name" className={input} />
            </label>
            <label className="block text-sm font-medium">
              Email *
              <input name="email" type="email" required autoComplete="email" className={input} />
            </label>
            <label className="block text-sm font-medium">
              Teléfono
              <input name="telefono" type="tel" autoComplete="tel" className={input} />
            </label>
            <label className="block text-sm font-medium">
              Mensaje *
              <textarea name="mensaje" required rows={5} className={input} />
            </label>
          </div>
          <button type="submit" className="mt-6 bg-cedres-600 px-6 py-3 font-bold text-white transition-colors hover:bg-cedres-800">
            Enviar
          </button>
        </form>
      </div>
    </>
  )
}
