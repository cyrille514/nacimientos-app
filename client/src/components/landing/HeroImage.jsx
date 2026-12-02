import { useState } from 'react'
import HospitalIllustration from './HospitalIllustration'

// Foto del centro: guarda tu imagen en client/public/images/hospital.jpg.
// Si el archivo no existe o no se puede cargar, se muestra la ilustración.
export default function HeroImage({
  src = '/images/hospital.jpg',
  alt = 'Fachada del centro médico',
}) {
  const [failed, setFailed] = useState(false)

  return (
    <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-brand-50 shadow-card">
      {failed ? (
        <HospitalIllustration className="h-full w-full" />
      ) : (
        <img
          src={src}
          alt={alt}
          width="1600"
          height="1200"
          decoding="async"
          fetchPriority="high"
          className="h-full w-full object-cover"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  )
}
