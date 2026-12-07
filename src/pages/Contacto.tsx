import { useState, type FormEvent } from 'react'
import Icon from '../components/Icon'
import { PageHero, usePageTitle } from '../components/ui'
import { services, site } from '../lib/content'

/**
 * Sitio 100% estático: el formulario arma un correo (mailto) con los datos.
 * Para recibir envíos sin abrir el cliente de correo, cambiar handleSubmit
 * por un POST a un servicio de formularios (Formspree, Web3Forms, etc.).
 */
export default function Contacto() {
  usePageTitle('Contacto')
  const { contact } = site
  const [sent, setSent] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const subject = `Consulta web: ${f.get('servicio') || 'General'} – ${f.get('nombre')}`
    const body = [
      `Nombre: ${f.get('nombre')}`,
      `Empresa: ${f.get('empresa') || '-'}`,
      `Teléfono: ${f.get('telefono') || '-'}`,
      `Email: ${f.get('email')}`,
      `Servicio: ${f.get('servicio') || '-'}`,
      '',
      String(f.get('mensaje') ?? ''),
    ].join('\n')
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const items = [
    { icon: 'pin', label: 'Dirección', value: `${contact.address}, ${contact.city}` },
    { icon: 'phone', label: 'Teléfono', value: contact.phone, href: `tel:${contact.phone.replace(/\s/g, '')}` },
    { icon: 'mail', label: 'Consultas', value: contact.email, href: `mailto:${contact.email}` },
    { icon: 'mail', label: 'Administración', value: contact.adminEmail, href: `mailto:${contact.adminEmail}` },
    { icon: 'clock', label: 'Horario', value: contact.hours },
  ]

  const input =
    'mt-1.5 w-full rounded-sm border border-steel-200 bg-white px-4 py-3 outline-none transition focus:border-wheat-500 focus:ring-2 focus:ring-wheat-500/30'

  return (
    <>
      <PageHero eyebrow="Contacto" title="Hablemos de tu proyecto" text="Completá el formulario o escribinos directamente. Te respondemos a la brevedad." />

      <section className="py-20">
        <div className="container-page grid gap-14 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <ul className="space-y-6">
              {items.map((it) => (
                <li key={it.label} className="flex gap-4">
                  <span className="grid size-12 shrink-0 place-items-center bg-ink-900 text-wheat-400">
                    <Icon name={it.icon} className="size-6" />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-steel-500">{it.label}</span>
                    {it.href ? (
                      <a href={it.href} className="text-lg font-medium hover:text-wheat-600">
                        {it.value}
                      </a>
                    ) : (
                      <span className="text-lg font-medium">{it.value}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-10 aspect-[4/3] overflow-hidden rounded-sm ring-1 ring-steel-200">
              <iframe
                title="Ubicación de Cedres"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(contact.mapQuery)}&z=15&output=embed`}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="h-fit bg-steel-100 p-8 sm:p-10">
            <h2 className="text-3xl font-bold uppercase">Solicitá un presupuesto</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm font-medium">Nombre *</span>
                <input name="nombre" required autoComplete="name" className={input} />
              </label>
              <label className="block">
                <span className="text-sm font-medium">Empresa</span>
                <input name="empresa" autoComplete="organization" className={input} />
              </label>
              <label className="block">
                <span className="text-sm font-medium">Email *</span>
                <input name="email" type="email" required autoComplete="email" className={input} />
              </label>
              <label className="block">
                <span className="text-sm font-medium">Teléfono</span>
                <input name="telefono" type="tel" autoComplete="tel" className={input} />
              </label>
              <label className="block sm:col-span-2">
                <span className="text-sm font-medium">Servicio de interés</span>
                <select name="servicio" className={input} defaultValue="">
                  <option value="">Seleccionar…</option>
                  {services.map((s) => (
                    <option key={s.slug}>{s.title}</option>
                  ))}
                </select>
              </label>
              <label className="block sm:col-span-2">
                <span className="text-sm font-medium">Mensaje *</span>
                <textarea name="mensaje" required rows={5} className={input} placeholder="Contanos sobre tu proyecto: ubicación, dimensiones, plazos…" />
              </label>
            </div>
            <button type="submit" className="btn-primary mt-8 w-full sm:w-auto">
              Enviar consulta <Icon name="arrow" className="size-5" />
            </button>
            {sent && (
              <p className="mt-4 text-sm text-field-700" role="status">
                Se abrió tu cliente de correo con la consulta lista para enviar.
              </p>
            )}
          </form>
        </div>
      </section>
    </>
  )
}
