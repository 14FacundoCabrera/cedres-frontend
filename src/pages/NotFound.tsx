import { Link } from 'react-router-dom'
import { usePageTitle } from '../components/ui'

export default function NotFound() {
  usePageTitle('Página no encontrada')
  return (
    <section className="bg-ink-900 pb-32 pt-44 text-center text-white">
      <p className="font-display text-8xl font-bold text-wheat-500">404</p>
      <h1 className="mt-4 text-4xl font-bold uppercase">Página no encontrada</h1>
      <p className="mt-3 text-steel-400">La página que buscás no existe o fue movida.</p>
      <Link to="/" className="btn-primary mt-10">
        Volver al inicio
      </Link>
    </section>
  )
}
