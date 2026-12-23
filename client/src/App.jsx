import { Routes, Route } from 'react-router-dom'

import ProtectedRoute from './components/ProtectedRoute'
import RoleRoute from './components/RoleRoute'

import Landing from './pages/Landing'
import Login from './pages/Login'
import Invitado from './pages/Invitado'
import Dashboard from './pages/Dashboard'
import Births from './pages/Births'
import BirthDetail from './pages/BirthDetail'
import Usuarios from './pages/Usuarios'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      {/* Pages publiques */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/invitado" element={<Invitado />} />

      {/* Pages protégées */}
      <Route element={<ProtectedRoute />}>
        <Route path="/panel" element={<Dashboard />} />
        <Route path="/nacimientos" element={<Births />} />
        <Route
          path="/nacimientos/:id"
          element={<BirthDetail />}
        />

        {/* Accès administrateur */}
        <Route element={<RoleRoute roles={['admin']} />}>
          <Route path="/usuarios" element={<Usuarios />} />
        </Route>
      </Route>

      {/* Page 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
