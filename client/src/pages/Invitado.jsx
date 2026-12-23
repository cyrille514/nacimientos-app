import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, Logo } from '../components/ui'
import {
  guestRequest, getGuestToken, saveGuestToken, clearGuestToken
} from '../services/guestService'

const inputClass = 'w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-900'

export default function Invitado() {
  const [token, setToken] = useState(getGuestToken)
  const [code, setCode] = useState('')
  const [births, setBirths] = useState([])
  const [medicos, setMedicos] = useState([])
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => { document.title = 'Modo invitado · Gestión de Nacimientos' }, [])

  useEffect(() => {
    if (!token) return
    let active = true
    Promise.all([guestRequest('/births', { token }), guestRequest('/medicos', { token })])
      .then(([b, m]) => {
        if (!active) return
        setBirths(b)
        setMedicos(m)
      }).catch(err => {
        if (!active) return
        setError(err.message)
        if (err.status === 401) {
          clearGuestToken()
          setToken(null)
          setBirths([])
          setMedicos([])
        }
      })
    return () => { active = false }
  }, [token])

  const handleError = err => {
    setError(err.message)
    if (err.status === 401) {
      clearGuestToken()
      setToken(null)
      setBirths([])
      setMedicos([])
    }
  }

  const enter = async e => {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      const session = await guestRequest('/session', {
        method: 'POST', body: { code: code.trim() }, token: null
      })
      saveGuestToken(session.token)
      setToken(session.token)
      setCode('')
    } catch (err) {
      setError(err.message)
    } finally { setBusy(false) }
  }

  const register = async e => {
    e.preventDefault()
    const form = e.currentTarget
    const v = Object.fromEntries(new FormData(form))
    setError('')
    setMessage('')
    setBusy(true)
    try {
      await guestRequest('/births', {
        method: 'POST', token,
        body: {
          madre: {
            nombre: v.nombre, apellidos: v.apellidos,
            documentoId: v.documentoId, fechaNacimiento: v.fechaNacimiento
          },
          medicoId: v.medicoId,
          fechaHora: new Date(v.fechaHora).toISOString(),
          tipoParto: v.tipoParto,
          recienNacido: { nombre: v.bebeNombre, sexo: v.sexo, pesoG: Number(v.pesoG) }
        }
      })
      setMessage('Nacimiento registrado')
      form.reset()
      try { setBirths(await guestRequest('/births', { token })) }
      catch (err) { handleError(err) }
    } catch (err) {
      handleError(err)
    } finally { setBusy(false) }
  }

  const logout = async () => {
    setBusy(true)
    setError('')
    try { await guestRequest('/session', { method: 'DELETE', token }) }
    catch { setError('No se pudo confirmar la revocación en el servidor') }
    finally {
      clearGuestToken()
      setToken(null)
      setBirths([])
      setMedicos([])
      setMessage('')
      setBusy(false)
    }
  }

  return (
    <main className="min-h-dvh px-4 py-10">
      <div className="mx-auto max-w-3xl space-y-6">
        <header className="text-center">
          <Logo className="mx-auto h-12 w-12 rounded-xl" />
          <h1 className="mt-4 text-2xl font-semibold">Gestión de Nacimientos</h1>
          <p>Modo invitado</p>
        </header>
        {error && <p role="alert" className="text-red-700">{error}</p>}
        {message && <p role="status" className="text-green-700">{message}</p>}
        {!token ? (
          <Card>
            <form onSubmit={enter} className="space-y-4">
              <h2 className="text-xl font-semibold">Acceso de invitado</h2>
              <p>Consulta las funciones de la plataforma. Para registrar nacimientos necesitas un código temporal.</p>
              <details className="rounded-lg border p-3">
                <summary className="cursor-pointer font-semibold">Información pública</summary>
                <p className="mt-2">La plataforma ayuda al personal autorizado a registrar nacimientos y consultar el registro del centro.</p>
                <p className="mt-2">Los datos personales requieren acceso autorizado.</p>
              </details>
              <label className="block">Código temporal
                <input className={inputClass} value={code}
                  onChange={e => setCode(e.target.value)} autoComplete="off" required />
              </label>
              <button disabled={busy} className="w-full rounded-lg bg-teal-700 p-3 text-white">
                Entrar como invitado
              </button>
            </form>
          </Card>
        ) : (
          <>
            <Card>
              <h2 className="mb-4 text-xl font-semibold">Registrar nacimiento</h2>
              <form onSubmit={register} className="space-y-3">
                <label className="block">Nombre de la madre
                  <input name="nombre" className={inputClass} required />
                </label>
                <label className="block">Apellidos
                  <input name="apellidos" className={inputClass} required />
                </label>
                <label className="block">Documento de identidad
                  <input name="documentoId" className={inputClass} minLength={3} required />
                </label>
                <label className="block">Fecha de nacimiento de la madre
                  <input name="fechaNacimiento" type="date" className={inputClass} required />
                </label>
                <label className="block">Médico
                  <select name="medicoId" className={inputClass} required>
                    <option value="">Seleccionar médico</option>
                    {medicos.map(m => <option key={m.id} value={m.id}>{m.nombre} {m.apellidos}</option>)}
                  </select>
                </label>
                <label className="block">Fecha y hora del parto
                  <input name="fechaHora" type="datetime-local" className={inputClass} required />
                </label>
                <label className="block">Tipo de parto
                  <select name="tipoParto" className={inputClass} required>
                    <option value="">Seleccionar</option>
                    <option value="vaginal">Vaginal</option>
                    <option value="cesarea">Cesárea</option>
                    <option value="instrumental">Instrumental</option>
                  </select>
                </label>
                <label className="block">Nombre del recién nacido
                  <input name="bebeNombre" className={inputClass} />
                </label>
                <label className="block">Sexo
                  <select name="sexo" className={inputClass} required>
                    <option value="">Seleccionar</option>
                    <option value="F">Femenino</option>
                    <option value="M">Masculino</option>
                    <option value="I">Indeterminado</option>
                  </select>
                </label>
                <label className="block">Peso en gramos
                  <input name="pesoG" type="number" min="300" max="7000" step="1"
                    className={inputClass} required />
                </label>
                <button disabled={busy} className="w-full rounded-lg bg-teal-700 p-3 text-white">
                  Registrar nacimiento
                </button>
              </form>
            </Card>
            <Card>
              <h2 className="mb-4 text-xl font-semibold">Mis registros</h2>
              {births.length === 0 && <p>No hay registros.</p>}
              <ul className="space-y-3">
                {births.map(b => <li key={b.id} className="rounded-lg border p-3">
                  {new Date(b.fecha_hora).toLocaleString('es')} · {b.tipo_parto}
                </li>)}
              </ul>
            </Card>
            <button disabled={busy} onClick={logout} className="rounded-lg border border-teal-700 px-5 py-3">
              Cerrar sesión de invitado
            </button>
          </>
        )}
        <div className="text-center">
          <Link to="/login" className="text-teal-700 hover:underline">Iniciar sesión con una cuenta</Link>
          <p><Link to="/" className="text-teal-700 hover:underline">Volver al inicio</Link></p>
        </div>
      </div>
    </main>
  )
}


