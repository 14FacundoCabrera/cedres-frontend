import { useParams } from "react-router-dom";
import Revelar from "../components/Revelar";
import {
  CabeceraAzul,
  Carrusel,
  FilaProyecto,
  // NovedadesLateral,
  usePageTitle,
} from "../components/ui";
import { proyectos, seccionDe } from "../lib/content";
import NotFound from "./NotFound";

export default function Seccion() {
  const { seccion: slug = "" } = useParams();
  const seccion = seccionDe(slug);
  usePageTitle(seccion?.titulo ?? "Página no encontrada");
  if (!seccion) return <NotFound />;

  const lista = proyectos.filter((p) => p.seccion === seccion.slug);

  return (
    <>
      <CabeceraAzul titulo={seccion.titulo} texto={seccion.descripcion} />
      <div className="container-page grid gap-12 pb-16 lg:grid-cols-[1fr_320px]">
        <div className={seccion.imagen ? "-mt-8" : "mt-10"}>
          {seccion.imagen && (
            <Carrusel
              compacto
              slides={[
                { titulo: seccion.imagenTitulo, imagen: seccion.imagen },
              ]}
            />
          )}

          <h2 className="titulo-seccion mt-10">Otros proyectos</h2>
          {lista.length ? (
            <ul className="mt-4 space-y-5">
              {lista.map((p) => (
                <Revelar as="li" key={p.slug}>
                  <FilaProyecto proyecto={p} />
                </Revelar>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-neutral-500">
              Todavía no hay proyectos cargados en esta sección.
            </p>
          )}
        </div>
        <div className="lg:pt-10">{/* <NovedadesLateral /> */}</div>
      </div>
    </>
  );
}
