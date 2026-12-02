import { Link } from 'react-router-dom'
import { ArrowRight, Badge, Button, Check } from '../ui'
import HeroImage from './HeroImage'

const POINTS = ['Acceso por roles', 'Historial de cambios', 'Certificados en PDF']

export default function Hero({ cta }) {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-14 lg:px-8 lg:py-24">
      <div>
        <Badge tone="brand">Registro clínico de nacimientos</Badge>

        <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          Gestión de nacimientos para centros sanitarios
        </h1>

        <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
          Registra madres, partos y recién nacidos, consulta cada ficha al instante y emite
          certificados en PDF. Todo en un solo lugar, con acceso según el rol de cada persona.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row *:w-full sm:*:w-auto">
          <Button as={Link} to={cta.to}>
            {cta.long}
            <ArrowRight size={16} />
          </Button>
          <Button as="a" href="#funciones" variant="secondary">
            Ver funciones
          </Button>
        </div>

        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-subtle">
          {POINTS.map((p) => (
            <li key={p} className="flex items-center gap-1.5">
              <Check size={14} className="text-brand-700" />
              {p}
            </li>
          ))}
        </ul>
      </div>

      <HeroImage />
    </section>
  )
}
