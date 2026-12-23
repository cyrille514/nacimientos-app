import { useEffect, useState } from 'react'
import {
  Link,
  Navigate,
  useNavigate,
  useSearchParams
} from 'react-router-dom'

import { useAuth } from '../context/AuthContext'
import {
  Alert,
  Button,
  Card,
  Field,
  Input,
  Logo
} from '../components/ui'

export default function Login() {
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const [params] = useSearchParams()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    document.title =
      'Iniciar sesión · Gestión de Nacimientos'
  }, [])

  if (user) {
    return <Navigate to="/panel" replace />
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    setError('')
    setLoading(true)

    try {
      await login(email, password)
      navigate('/panel')
    } catch (err) {
      setError(
        err.message || 'No se pudo iniciar sesión'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-dvh items-center justify-center px-4 py-10">
      <div className="w-full max-w-sm">

        {/* En-tête */}
        <div className="mb-8 flex flex-col items-center text-center">
          <Logo className="h-11 w-11 rounded-xl" />

          <h1 className="mt-5 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
            Gestión de Nacimientos
          </h1>

          <p className="mt-1 text-sm text-ink-muted">
            Inicia sesión para continuar
          </p>
        </div>

        <Card>
          <form
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            {params.get('expired') === '1' && !error && (
              <Alert tone="info">
                Tu sesión ha caducado. Inicia sesión de nuevo.
              </Alert>
            )}

            {error && <Alert>{error}</Alert>}

            <Field label="Email">
              <Input
                type="email"
                autoComplete="username"
                autoCapitalize="none"
                spellCheck={false}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </Field>

            <Field label="Contraseña">
              <Input
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </Field>

            <Button
              type="submit"
              loading={loading}
              className="w-full"
            >
              Entrar
            </Button>
          </form>

          {/* Séparateur */}
          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-gray-200" />

            <span className="text-sm text-ink-muted">
              o
            </span>

            <div className="h-px flex-1 bg-gray-200" />
          </div>

          {/* Bouton invité */}
          <Link
            to="/invitado"
            className="flex w-full items-center justify-center rounded-lg border border-teal-700 px-4 py-3 text-sm font-semibold text-teal-700 transition hover:bg-teal-50"
          >
            Entrar como invitado
          </Link>

          <p className="mt-2 text-center text-xs text-ink-muted">
            Acceso público sin cuenta
          </p>
        </Card>

        {/* Retour à l'accueil */}
        <p className="mt-6 text-center text-sm text-ink-muted">
          <Link
            to="/"
            className="font-medium text-brand-700 hover:underline"
          >
            ← Volver al inicio
          </Link>
        </p>

      </div>
    </div>
  )
}
