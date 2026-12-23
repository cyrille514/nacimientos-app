import { Badge } from '../ui'
import HeroImage from './HeroImage'

export default function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-14 pt-6 sm:px-6 sm:pb-20 sm:pt-8 lg:px-8">
      <HeroImage />

      <div className="mx-auto mt-10 max-w-3xl text-center sm:mt-12">
        <Badge tone="brand">
          Registro clínico de nacimientos
        </Badge>

        <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          Gestión de nacimientos para centros sanitarios
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
          Registra madres, partos y recién nacidos, consulta cada ficha al instante y emite
          certificados en PDF. Todo en un solo lugar, con acceso según el rol de cada persona.
        </p>
      </div>
    </section>
  )
}
