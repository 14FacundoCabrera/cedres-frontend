import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { site } from '../lib/content'
import Icon from './Icon'
import Logo from './Logo'

const nav = [
  { to: '/', label: 'Inicio' },
  { to: '/empresa', label: 'Empresa' },
  { to: '/servicios', label: 'Servicios' },
  { to: '/proyectos', label: 'Proyectos' },
  { to: '/novedades', label: 'Novedades' },
  { to: '/contacto', label: 'Contacto' },
]

function Header() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const overHero = pathname === '/' && !scrolled && !open

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        overHero ? 'bg-transparent' : 'bg-ink-900/95 shadow-lg backdrop-blur'
      }`}
    >
      <div className="container-page flex h-20 items-center justify-between">
        <Link to="/" aria-label="Cedres, inicio">
          <Logo light />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `px-3 py-2 font-display text-lg font-medium uppercase tracking-wider transition-colors ${
                  isActive ? 'text-wheat-400' : 'text-white/85 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link to="/contacto" className="btn-primary ml-4 !py-2 !text-base">
            Pedir presupuesto
          </Link>
        </nav>

        <button
          type="button"
          className="text-white lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setOpen((o) => !o)}
        >
          <Icon name={open ? 'close' : 'menu'} className="size-8" />
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" className="border-t border-white/10 bg-ink-900 lg:hidden" aria-label="Principal">
          <div className="container-page flex flex-col py-4">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `py-3 font-display text-xl uppercase tracking-wider ${isActive ? 'text-wheat-400' : 'text-white'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}

function Footer() {
  const { contact } = site
  const socials = Object.entries(site.social).filter(([, url]) => url)
  return (
    <footer className="bg-ink-950 text-steel-400">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <Logo light />
          <p className="mt-5 max-w-sm">{site.tagline}. Proyecto, dirección y construcción de obras para la agroindustria en todo Uruguay.</p>
          {socials.length > 0 && (
            <ul className="mt-6 flex gap-4">
              {socials.map(([name, url]) => (
                <li key={name}>
                  <a href={url} target="_blank" rel="noreferrer" className="capitalize hover:text-white">
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div>
          <h2 className="font-display text-lg font-semibold uppercase tracking-wider text-white">Secciones</h2>
          <ul className="mt-4 space-y-2">
            {nav.slice(1).map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-lg font-semibold uppercase tracking-wider text-white">Contacto</h2>
          <ul className="mt-4 space-y-3">
            <li className="flex gap-3">
              <Icon name="pin" className="size-5 shrink-0 text-wheat-500" />
              <span>
                {contact.address}
                <br />
                {contact.city}
              </span>
            </li>
            <li className="flex gap-3">
              <Icon name="phone" className="size-5 shrink-0 text-wheat-500" />
              <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="hover:text-white">
                {contact.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Icon name="mail" className="size-5 shrink-0 text-wheat-500" />
              <a href={`mailto:${contact.email}`} className="break-all hover:text-white">
                {contact.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-6 text-sm sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.fullName}
          </p>
          <p>{contact.city}</p>
        </div>
      </div>
    </footer>
  )
}

export default function Layout() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-white focus:p-3">
        Saltar al contenido
      </a>
      <Header />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      {site.contact.whatsapp && (
        <a
          href={`https://wa.me/${site.contact.whatsapp}`}
          target="_blank"
          rel="noreferrer"
          aria-label="Escribinos por WhatsApp"
          className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-xl transition-transform hover:scale-105"
        >
          <Icon name="whatsapp" className="size-7" />
        </a>
      )}
      <Footer />
    </div>
  )
}
