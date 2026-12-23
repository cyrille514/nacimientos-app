import { Routes, Route } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import RoleRoute from './components/RoleRoute'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Invitado from './pages/Invitado'
import CodigosInvitados from './pages/CodigosInvitados'
import Dashboard from './pages/Dashboard'
import Births from './pages/Births'
import BirthDetail from './pages/BirthDetail'
import Usuarios from './pages/Usuarios'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/invitado" element={<Invitado />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/panel" element={<Dashboard />} />
        <Route path="/nacimientos" element={<Births />} />
        <Route path="/nacimientos/:id" element={<BirthDetail />} />
        <Route element={<RoleRoute roles={['admin']} />}>
          <Route path="/usuarios" element={<Usuarios />} />
          <Route path="/codigos-invitados" element={<CodigosInvitados />} />
        </Route>
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

