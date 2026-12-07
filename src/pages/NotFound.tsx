import { Link } from 'react-router-dom'
import { CabeceraAzul, usePageTitle } from '../components/ui'

export default function NotFound() {
  usePageTitle('Página no encontrada')
  return (
    <>
      <CabeceraAzul titulo="Página no encontrada" texto="La página que buscás no existe o fue movida." />
      <div className="container-page py-12">
        <Link to="/" className="font-bold text-cedres-600 hover:underline">
          ← Volver al inicio
        </Link>
      </div>
    </>
  )
}
