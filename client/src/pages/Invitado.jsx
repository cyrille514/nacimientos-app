import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Card, Logo } from '../components/ui'

export default function Invitado() {
  useEffect(() => {
    document.title =
      'Modo invitado · Gestión de Nacimientos'
  }, [])

  return (
    <main className="flex min-h-dvh items-center justify-center px-4 py-10">
      <div className="w-full max-w-sm">

        <div className="mb-8 flex flex-col items-center text-center">
          <Logo className="h-11 w-11 rounded-xl" />

          <h1 className="mt-5 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
            Gestión de Nacimientos
          </h1>

          <p className="mt-1 text-sm text-ink-muted">
            Modo invitado
          </p>
        </div>

        <Card>
          <div className="space-y-4 text-center">
            <h2 className="text-lg font-semibold text-ink">
              Bienvenido
            </h2>

            <p className="text-sm text-ink-muted">
              Estás utilizando la aplicación como invitado.
            </p>

            <p className="text-sm text-ink-muted">
              Para consultar o registrar nacimientos,
              inicia sesión con tu cuenta.
            </p>

            <Link
              to="/login"
              className="flex w-full items-center justify-center rounded-lg bg-teal-700 px-4 py-3 text-sm font-semibold text-white hover:bg-teal-800"
            >
              Iniciar sesión
            </Link>
          </div>
        </Card>

        <p className="mt-6 text-center text-sm text-ink-muted">
          <Link
            to="/"
            className="font-medium text-brand-700 hover:underline"
          >
            ← Volver al inicio
          </Link>
        </p>

      </div>
    </main>
  )
}