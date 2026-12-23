import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Card, Logo } from '../components/ui'

export default function Invitado() {
  useEffect(() => {
    document.title = 'Modo invitado · Gestión de Nacimientos'
  }, [])

  const informacion = [
    {
      titulo: '¿Qué es la aplicación?',
      descripcion:
        'Es una plataforma para gestionar los registros de nacimientos en centros sanitarios.',
    },
    {
      titulo: 'Registro de nacimientos',
      descripcion:
        'El personal autorizado puede registrar y consultar los nacimientos desde su cuenta.',
    },
    {
      titulo: 'Gestión de profesionales',
      descripcion:
        'La plataforma permite organizar la información de los profesionales autorizados.',
    },
    {
      titulo: 'Seguridad y privacidad',
      descripcion:
        'Los datos personales están reservados al personal autorizado. El modo invitado ofrece información general.',
    },
  ]

  return (
    <main className="min-h-dvh px-4 py-10">
      <div className="mx-auto max-w-3xl">

        <header className="mb-8 flex flex-col items-center text-center">
          <Logo className="h-12 w-12 rounded-xl" />

          <h1 className="mt-4 text-2xl font-semibold text-ink">
            Gestión de Nacimientos
          </h1>

          <p className="mt-2 text-sm text-ink-muted">
            Portal público · Modo invitado
          </p>
        </header>

        <Card>
          <div className="space-y-3">
            <h2 className="text-xl font-semibold text-ink">
              Bienvenido
            </h2>

            <p className="text-sm text-ink-muted">
              Aquí puedes conocer las funciones de la plataforma
              sin crear una cuenta.
            </p>
          </div>
        </Card>

        <section className="mt-6">
          <h2 className="mb-4 text-lg font-semibold text-ink">
            Información pública
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            {informacion.map((item) => (
              <Card key={item.titulo}>
                <h3 className="mb-2 font-semibold text-teal-700">
                  {item.titulo}
                </h3>

                <p className="text-sm text-ink-muted">
                  {item.descripcion}
                </p>
              </Card>
            ))}
          </div>
        </section>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            to="/login"
            className="flex flex-1 items-center justify-center rounded-lg bg-teal-700 px-5 py-3 font-semibold text-white hover:bg-teal-800"
          >
            Iniciar sesión
          </Link>

          <Link
            to="/"
            className="flex flex-1 items-center justify-center rounded-lg border border-teal-700 px-5 py-3 font-semibold text-teal-700 hover:bg-teal-50"
          >
            Volver al inicio
          </Link>
        </div>

      </div>
    </main>
  )
}


