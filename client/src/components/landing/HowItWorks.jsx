const STEPS = [
  {
    title: 'Registra el parto',
    text: 'Introduce los datos de la madre, el médico responsable y las características del parto.',
  },
  {
    title: 'Añade los recién nacidos',
    text: 'Anota peso, talla y Apgar de cada bebé; en un parto múltiple, añade los que hagan falta.',
  },
  {
    title: 'Consulta y certifica',
    text: 'Busca cualquier ficha, edítala si es necesario y descarga el certificado en PDF.',
  },
]

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-balance text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Cómo funciona
          </h2>
          <p className="mt-3 text-ink-muted">Tres pasos, del alta al certificado.</p>
        </div>

        <ol className="mt-10 grid gap-8 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title} className="flex gap-4 md:flex-col">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-700 text-sm font-semibold text-white">
                {i + 1}
              </span>
              <div>
                <h3 className="text-sm font-semibold text-ink">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
