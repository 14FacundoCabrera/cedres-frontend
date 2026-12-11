import { Link, useParams } from "react-router-dom";
import {
  FichaProyecto,
  ImagenProyecto,
  // NovedadesLateral,
  Prosa,
  usePageTitle,
} from "../components/ui";
import { proyectos, seccionDe } from "../lib/content";
import NotFound from "./NotFound";

export default function Proyecto() {
  const { slug } = useParams();
  const proyecto = proyectos.find((p) => p.slug === slug);
  usePageTitle(proyecto?.titulo ?? "Proyecto no encontrado");
  if (!proyecto) return <NotFound />;

  const seccion = seccionDe(proyecto.seccion);

  return (
    <>
      <section className="bg-cedres-600 text-white">
        <div className="container-page pb-10 pt-8">
          {seccion && (
            <Link
              to={`/${seccion.slug}`}
              className="text-sm font-bold text-cedres-300 hover:text-white"
            >
              ← {seccion.titulo}
            </Link>
          )}
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
            {proyecto.titulo}
          </h1>
        </div>
      </section>
      <div className="container-page grid gap-12 py-12 lg:grid-cols-[1fr_320px]">
        <article>
          {proyecto.imagen && (
            <div className="overflow-hidden shadow-lg">
              <ImagenProyecto proyecto={proyecto} />
            </div>
          )}
          <div className="mt-8 bg-gris-100 p-6">
            <FichaProyecto proyecto={proyecto} />
          </div>
          {proyecto.html && (
            <div className="mt-8">
              <Prosa html={proyecto.html} />
            </div>
          )}
        </article>
        {/* <NovedadesLateral /> */}
      </div>
    </>
  );
}
