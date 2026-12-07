import { CabeceraAzul, Prosa, usePageTitle } from '../components/ui'
import { paginaPublicada } from '../lib/content'
import NotFound from './NotFound'

export default function Pagina({ slug }: { slug: string }) {
  const pagina = paginaPublicada(slug)
  usePageTitle(pagina?.titulo ?? 'Página no encontrada')
  if (!pagina) return <NotFound />
  return (
    <>
      <CabeceraAzul titulo={pagina.titulo} />
      <div className="container-page max-w-4xl py-14">
        <Prosa html={pagina.html} />
      </div>
    </>
  )
}
