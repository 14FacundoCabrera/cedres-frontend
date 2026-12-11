import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { novedades, paginaPublicada, secciones, site } from "../lib/content";
import Revelar from "./Revelar";

const principal = [
  ...secciones.map((s) => ({ to: `/${s.slug}`, label: s.titulo })),
  { to: "/servicios", label: "Servicios" },
];

function Header() {
  const { pathname } = useLocation();
  const [abierto, setAbierto] = useState(false);
  const [ruta, setRuta] = useState(pathname);
  if (ruta !== pathname) {
    setRuta(pathname);
    setAbierto(false);
  }

  const secundario = [
    { to: "/", label: "Inicio" },
    ...(paginaPublicada("quienes-somos")
      ? [{ to: "/quienes-somos", label: "Quienes Somos" }]
      : []),
    { to: "/contacto", label: "Contacto" },
  ];

  return (
    <header className="sticky top-0 z-50 shadow-md">
      <div className="bg-cedres-800">
        <nav
          className="container-page flex h-8 items-center justify-end gap-4 text-xs font-bold text-white"
          aria-label="Secundario"
        >
          {secundario.map((i) => (
            <NavLink
              key={i.to}
              to={i.to}
              end
              className={({ isActive }) =>
                isActive ? "underline underline-offset-4" : "hover:underline"
              }
            >
              {i.label}
            </NavLink>
          ))}
        </nav>
      </div>
      <div className="bg-cedres-600">
        <div className="container-page flex h-20 items-center justify-between">
          <Link to="/" aria-label="Cedres, inicio" className="shrink-0">
            <img
              src="/images/marca/logo-blanco-sobre-azul.png"
              alt="cedres"
              width={220}
              height={66}
              className="h-12 w-auto sm:h-14"
            />
          </Link>

          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Principal"
          >
            {principal.map((i) => (
              <NavLink
                key={i.to}
                to={i.to}
                className={({ isActive }) =>
                  `rounded px-3 py-2 text-[1.05rem] font-bold transition-colors ${
                    isActive
                      ? "bg-white/10 text-white"
                      : "text-white/85 hover:text-white"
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
            aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setAbierto((a) => !a)}
          >
            <svg
              viewBox="0 0 24 24"
              className="size-7"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              aria-hidden="true"
            >
              {abierto ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>

        {abierto && (
          <nav
            id="menu-movil"
            className="border-t border-white/15 lg:hidden"
            aria-label="Principal"
          >
            <div className="container-page flex flex-col py-3">
              {principal.map((i) => (
                <NavLink
                  key={i.to}
                  to={i.to}
                  className={({ isActive }) =>
                    `py-3 text-lg font-bold ${isActive ? "text-white" : "text-white/80"}`
                  }
                >
                  {i.label}
                </NavLink>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}

function Footer() {
  const mapa = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.direccion)}`;
  const empresa = [
    { to: "/servicios", label: "Servicios" },
    ...(paginaPublicada("quienes-somos")
      ? [{ to: "/quienes-somos", label: "Quienes Somos" }]
      : []),
    ...(novedades.length ? [{ to: "/novedades", label: "Novedades" }] : []),
    { to: "/contacto", label: "Contacto" },
  ];
  const titulo =
    "text-xs font-bold uppercase tracking-[0.18em] text-cedres-300";
  const enlace =
    "link-subrayado text-white/85 transition-colors hover:text-white";

  return (
    <footer className="relative bg-cedres-600 text-white">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <Revelar>
          <Link to="/" aria-label="Cedres, inicio" className="inline-block">
            <img
              src="/images/marca/logo-blanco-sobre-azul.png"
              alt="cedres"
              width={220}
              height={66}
              className="h-12 w-auto"
            />
          </Link>
        </Revelar>

        <Revelar retraso={100}>
          <h2 className={titulo}>Proyectos</h2>
          <ul className="mt-4 space-y-2.5">
            {secciones.map((s) => (
              <li key={s.slug}>
                <Link to={`/${s.slug}`} className={enlace}>
                  {s.titulo}
                </Link>
              </li>
            ))}
          </ul>
        </Revelar>

        <Revelar retraso={200}>
          <h2 className={titulo}>Empresa</h2>
          <ul className="mt-4 space-y-2.5">
            {empresa.map((i) => (
              <li key={i.to}>
                <Link to={i.to} className={enlace}>
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
        </Revelar>

        <Revelar retraso={300}>
          <h2 className={titulo}>Contacto</h2>
          <address className="mt-4 space-y-3 not-italic">
            <a
              href={mapa}
              target="_blank"
              rel="noreferrer"
              className="group flex gap-3 text-white/85 hover:text-white"
            >
              <IconoPin />
              <span className="link-subrayado">{site.direccion}</span>
            </a>
            <a
              href={`mailto:${site.email}`}
              className="group flex gap-3 text-white/85 hover:text-white"
            >
              <IconoMail />
              <span className="link-subrayado break-all">{site.email}</span>
            </a>
          </address>
        </Revelar>
      </div>

      <div className="bg-cedres-800">
        <div className="container-page flex items-center justify-between gap-4 py-4 text-sm text-white/70">
          <p>
            © {new Date().getFullYear()} {site.nombre}
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group flex items-center gap-2 rounded-full border border-white/25 px-4 py-1.5 text-white/85 transition-colors hover:border-white hover:text-white"
          >
            Volver arriba
            <svg
              viewBox="0 0 24 24"
              className="size-4 transition-transform duration-300 group-hover:-translate-y-1"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 19V5M6 11l6-6 6 6" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
}

function IconoPin() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="mt-0.5 size-5 shrink-0 text-cedres-300"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  );
}

function IconoMail() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="mt-0.5 size-5 shrink-0 text-cedres-300"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="1" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}

export default function Layout() {
  const { pathname } = useLocation();
  // Con llaves: en Chrome reciente scrollTo devuelve una Promise y React la tomaría como cleanup.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-white focus:p-3"
      >
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido" className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
