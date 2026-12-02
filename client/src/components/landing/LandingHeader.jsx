import { Link } from 'react-router-dom'
import { Button, Logo } from '../ui'

const LINKS = [
  { href: '#funciones', label: 'Funciones' },
  { href: '#como-funciona', label: 'Cómo funciona' },
  { href: '#seguridad', label: 'Seguridad' },
]

export default function LandingHeader({ cta }) {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-surface/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex min-w-0 items-center gap-2.5">
          <Logo />
          <span className="truncate text-sm font-semibold tracking-tight text-ink">
            Gestión de Nacimientos
          </span>
        </Link>

        <nav aria-label="Secciones" className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-control px-3 py-2 text-sm font-medium text-ink-muted transition-colors hover:bg-slate-100 hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <Button as={Link} to={cta.to} size="sm">
          {cta.short}
        </Button>
      </div>
    </header>
  )
}
