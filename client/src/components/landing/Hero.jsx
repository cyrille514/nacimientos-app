import { Link } from 'react-router-dom'
import { ArrowRight, Badge, Button, Check } from '../ui'
import HeroImage from './HeroImage'

const POINTS = ['Acceso por roles', 'Historial de cambios', 'Certificados en PDF']

export default function Hero({ cta }) {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-14 pt-6 sm:px-6 sm:pb-20 sm:pt-8 lg:px-8">
      <HeroImage />

      <div className="mx-auto mt-10 max-w-3xl text-center sm:mt-12">
        <Badge tone="brand">Registro clínico de nacimientos</Badge>

        <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          Gestión de nacimientos para centros sanitarios
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
          Registra madres, partos y recién nacidos, consulta cada ficha al instante y emite
          certificados en PDF. Todo en un solo lugar, con acceso según el rol de cada persona.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center *:w-full sm:*:w-auto">
          <Button as={Link} to={cta.to}>
            {cta.long}
            <ArrowRight size={16} />
          </Button>
          <Button as="a" href="#funciones" variant="secondary">
            Ver funciones
          </Button>
        </div>

        <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-ink-subtle">
          {POINTS.map((p) => (
            <li key={p} className="flex items-center gap-1.5">
              <Check size={14} className="text-brand-700" />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}






