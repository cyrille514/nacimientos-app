import { Link } from 'react-router-dom'
import { Button, Logo } from '../ui'

const LINKS = [
  { href: '#funciones', label: 'Funciones' },
  { href: '#como-funciona', label: 'Cómo funciona' },
  { href: '#seguridad', label: 'Seguridad' }
]

export default function LandingHeader({ cta }) {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-surface/95 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">

        {/* Logo et accès */}
        <div className="flex items-center justify-between gap-3 py-3">

          <Link
            to="/"
            className="flex min-w-0 items-center gap-2"
          >
            <Logo className="h-9 w-9 shrink-0 rounded-lg" />

            <span className="text-sm font-semibold leading-tight tracking-tight text-ink sm:text-base">
              Gestión de Nacimientos
            </span>
          </Link>

          {/* Navigation sur ordinateur */}
          <nav
            aria-label="Secciones"
            className="hidden items-center gap-1 md:flex"
          >
            {LINKS.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-ink-muted transition-colors hover:bg-slate-100 hover:text-ink"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="shrink-0">
            <Button as={Link} to={cta.to} size="sm">
              {cta.short}
            </Button>
          </div>
        </div>

        {/* Navigation visible sur téléphone */}
        <nav
          aria-label="Secciones en móvil"
          className="flex flex-wrap items-center justify-center gap-2 border-t border-line pb-3 pt-3 md:hidden"
        >
          {LINKS.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="inline-flex min-h-11 items-center justify-center rounded-lg border border-line px-3 py-2 text-center text-xs font-medium text-ink transition-colors hover:bg-teal-50 hover:text-teal-700"
            >
              {label}
            </a>
          ))}
        </nav>

      </div>
    </header>
  )
}