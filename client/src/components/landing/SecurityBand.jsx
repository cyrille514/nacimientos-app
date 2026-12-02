import { Check, ShieldCheck } from '../ui'

const POINTS = [
  'Acceso solo con una cuenta y un rol asignado',
  'Políticas de seguridad en la propia base de datos',
  'Historial de cambios en madres, partos y recién nacidos',
  'Sesiones que caducan y se renuevan de forma segura',
]

export default function SecurityBand() {
  return (
    <section id="seguridad" className="scroll-mt-20 bg-sidebar">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:items-center lg:px-8">
        <div>
          <ShieldCheck size={28} className="text-brand-100" />
          <h2 className="mt-4 text-balance text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Pensada para datos sensibles
          </h2>
          <p className="mt-3 max-w-md text-sidebar-muted">
            Los registros de nacimiento son información delicada. Cada persona accede solo a lo que
            su rol le permite.
          </p>
        </div>

        <ul className="space-y-3">
          {POINTS.map((p) => (
            <li key={p} className="flex items-start gap-3 text-sm text-white">
              <Check size={16} className="mt-0.5 shrink-0 text-brand-100" />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
