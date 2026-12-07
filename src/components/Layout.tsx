import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { paginaPublicada, secciones, site } from '../lib/content'

const principal = [...secciones.map((s) => ({ to: `/${s.slug}`, label: s.titulo })), { to: '/servicios', label: 'Servicios' }]

function Header() {
  const { pathname } = useLocation()
  const [abierto, setAbierto] = useState(false)
  const [ruta, setRuta] = useState(pathname)
  if (ruta !== pathname) {
    setRuta(pathname)
    setAbierto(false)
  }

  const secundario = [
    { to: '/', label: 'Inicio' },
    ...(paginaPublicada('quienes-somos') ? [{ to: '/quienes-somos', label: 'Quienes Somos' }] : []),
    { to: '/contacto', label: 'Contacto' },
  ]

  return (
    <header className="sticky top-0 z-50 shadow-md">
      <div className="bg-cedres-800">
        <nav className="container-page flex h-8 items-center justify-end gap-4 text-xs font-bold text-white" aria-label="Secundario">
          {secundario.map((i) => (
            <NavLink key={i.to} to={i.to} end className={({ isActive }) => (isActive ? 'underline underline-offset-4' : 'hover:underline')}>
              {i.label}
            </NavLink>
          ))}
        </nav>
      </div>
      <div className="bg-cedres-600">
        <div className="container-page flex h-20 items-center justify-between">
          <Link to="/" aria-label="Cedres, inicio" className="shrink-0">
            <img src="/images/marca/logo-blanco-sobre-azul.png" alt="cedres" width={220} height={66} className="h-12 w-auto sm:h-14" />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
            {principal.map((i) => (
              <NavLink
                key={i.to}
                to={i.to}
                className={({ isActive }) =>
                  `rounded px-3 py-2 text-[1.05rem] font-bold transition-colors ${
                    isActive ? 'bg-white/10 text-white' : 'text-white/85 hover:text-white'
                  }`
                }
              >
                {i.label}
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            className="rounded p-2 text-white lg:hidden"
            aria-expanded={abierto}
            aria-controls="menu-movil"
            aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setAbierto((a) => !a)}
          >
            <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
              {abierto ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>

        {abierto && (
          <nav id="menu-movil" className="border-t border-white/15 lg:hidden" aria-label="Principal">
            <div className="container-page flex flex-col py-3">
              {principal.map((i) => (
                <NavLink
                  key={i.to}
                  to={i.to}
                  className={({ isActive }) => `py-3 text-lg font-bold ${isActive ? 'text-white' : 'text-white/80'}`}
                >
                  {i.label}
                </NavLink>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="bg-gris-50">
      <div className="container-page flex items-center gap-4 py-12 text-sm text-gris-500">
        <img src="/images/marca/isotipo.png" alt="" width={52} height={49} className="size-11" />
        <address className="not-italic leading-relaxed">
          {site.direccion}
          <br />
          <a href={`mailto:${site.email}`} className="hover:text-cedres-600">
            {site.email}
          </a>
        </address>
      </div>
    </footer>
  )
}

export default function Layout() {
  const { pathname } = useLocation()
  // Con llaves: en Chrome reciente scrollTo devuelve una Promise y React la tomaría como cleanup.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-white focus:p-3">
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido" className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
