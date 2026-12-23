import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { authFetch } from '../services/authService'

const API = import.meta.env.VITE_API_URL.replace(/\/+$/, '')

async function request(path, method = 'GET') {
  const res = await authFetch(`${API}/guest${path}`, { method })
  if (res.status === 204) return null
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error?.message || 'Error en la solicitud')
  return data
}

export default function CodigosInvitados() {
  const [codes, setCodes] = useState([])
  const [newCode, setNewCode] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const load = async () => setCodes(await request('/codes'))

  useEffect(() => {
    request('/codes').then(setCodes).catch(err => setError(err.message))
  }, [])

  const generate = async () => {
    setError('')
    setNewCode('')
    setBusy(true)
    try {
      const data = await request('/codes', 'POST')
      setNewCode(data.code)
      await load()
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  const revoke = async id => {
    if (!window.confirm('¿Revocar este acceso?')) return
    setError('')
    setBusy(true)
    try {
      await request(`/codes/${id}`, 'DELETE')
      await load()
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="mx-auto max-w-2xl space-y-5 px-4 py-10">
      <h1 className="text-2xl font-semibold">Códigos de invitados</h1>
      {error && <p role="alert" className="text-red-700">{error}</p>}
      <button disabled={busy} onClick={generate} className="rounded-lg bg-teal-700 px-5 py-3 text-white">
        Generar código de 60 minutos
      </button>
      {newCode && (
        <div className="rounded-lg border p-4">
          <p>Copia este código y compártelo de forma segura.</p>
          <code className="break-all">{newCode}</code>
        </div>
      )}
      {codes.map(c => (
        <div key={c.id} className="space-y-2 rounded-lg border p-4">
          <p>Creado: {new Date(c.created_at).toLocaleString('es')}</p>
          <p>Expira: {new Date(c.expires_at).toLocaleString('es')}</p>
          <p>{c.revoked_at ? 'Revocado' : new Date(c.expires_at) <= new Date()
            ? 'Expirado' : c.redeemed_at ? 'En uso' : 'Disponible'}</p>
          {!c.revoked_at && <button disabled={busy} onClick={() => revoke(c.id)}
            className="text-red-700 hover:underline">Revocar acceso</button>}
        </div>
      ))}
      <Link to="/panel" className="text-teal-700">Volver al panel</Link>
    </main>
  )
}

