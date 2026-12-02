import { Link } from 'react-router-dom'
import { ArrowRight, Button } from '../ui'

export default function CallToAction({ cta }) {
  return (
    <section className="border-t border-line bg-surface">
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 sm:py-20">
        <h2 className="text-balance text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          Empieza a registrar nacimientos
        </h2>
        <p className="mt-3 text-ink-muted">
          Accede con tu cuenta para gestionar los nacimientos de tu centro.
        </p>
        <div className="mt-8 flex justify-center">
          <Button as={Link} to={cta.to}>
            {cta.long}
            <ArrowRight size={16} />
          </Button>
        </div>
      </div>
    </section>
  )
}
