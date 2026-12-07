import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Contacto from './pages/Contacto'
import Empresa from './pages/Empresa'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import NovedadDetalle from './pages/NovedadDetalle'
import Novedades from './pages/Novedades'
import ProyectoDetalle from './pages/ProyectoDetalle'
import Proyectos from './pages/Proyectos'
import Servicios from './pages/Servicios'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="empresa" element={<Empresa />} />
        <Route path="servicios" element={<Servicios />} />
        <Route path="proyectos" element={<Proyectos />} />
        <Route path="proyectos/:slug" element={<ProyectoDetalle />} />
        <Route path="novedades" element={<Novedades />} />
        <Route path="novedades/:slug" element={<NovedadDetalle />} />
        <Route path="contacto" element={<Contacto />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
