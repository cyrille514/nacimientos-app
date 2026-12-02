import { Baby, ClipboardList, FileDown, Search, ShieldCheck, Users } from '../ui'

const FEATURES = [
  {
    icon: ClipboardList,
    title: 'Registro completo',
    text: 'Madre, parto y recién nacido en un único formulario guiado, con validación de los datos.',
  },
  {
    icon: Baby,
    title: 'Partos múltiples',
    text: 'Añade hasta cinco recién nacidos por parto, cada uno con su peso, talla y Apgar.',
  },
  {
    icon: Search,
    title: 'Búsqueda y filtros',
    text: 'Encuentra un nacimiento por nombre, documento, fechas, médico o tipo de parto.',
  },
  {
    icon: FileDown,
    title: 'Certificados en PDF',
    text: 'Genera el certificado de cada recién nacido con un clic, listo para imprimir.',
  },
  {
    icon: Users,
    title: 'Usuarios y roles',
    text: 'Administradores, médicos y personal administrativo, cada uno con los permisos que necesita.',
  },
  {
    icon: ShieldCheck,
    title: 'Seguridad y trazabilidad',
    text: 'Datos protegidos con políticas de acceso en la base de datos y registro de cambios.',
  },
]

export default function FeatureGrid() {
  return (
    <section id="funciones" className="scroll-mt-20 border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-balance text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Todo lo necesario para registrar un nacimiento
          </h2>
          <p className="mt-3 text-ink-muted">
            Una herramienta sencilla para el trabajo diario del centro, desde el alta hasta el
            certificado.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-card border border-line bg-canvas p-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-control bg-brand-50 text-brand-700">
                <Icon size={18} />
              </span>
              <h3 className="mt-4 text-sm font-semibold text-ink">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
