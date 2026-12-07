import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Contacto from './pages/Contacto'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Novedades, { Novedad } from './pages/Novedades'
import Pagina from './pages/Pagina'
import Proyecto from './pages/Proyecto'
import Seccion from './pages/Seccion'
import Servicios from './pages/Servicios'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="servicios" element={<Servicios />} />
        <Route path="contacto" element={<Contacto />} />
        <Route path="quienes-somos" element={<Pagina slug="quienes-somos" />} />
        <Route path="novedades" element={<Novedades />} />
        <Route path="novedades/:slug" element={<Novedad />} />
        <Route path="proyectos/:slug" element={<Proyecto />} />
        <Route path=":seccion" element={<Seccion />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
