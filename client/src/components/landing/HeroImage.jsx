import { useState } from 'react'
import HospitalIllustration from './HospitalIllustration'

// Bannière horizontale. La photo se lit dans client/public/images/hospital.jpg.
// Si le fichier n'existe pas ou ne charge pas, on affiche l'illustration.
// position : partie de la photo qui reste visible quand elle est recadrée (par défaut, le centre).
export default function HeroImage({
  src = '/images/hospital.jpg',
  alt = 'Profesional sanitario con un estetoscopio en un centro médico',
  position = 'object-center',
}) {
  const [failed, setFailed] = useState(false)

  return (
    <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-brand-100 shadow-card sm:aspect-[16/7] lg:aspect-[21/8]">
      {failed ? (
        <HospitalIllustration className="h-full w-full" fit="meet" />
      ) : (
        <img
          src={src}
          alt={alt}
          width="1600"
          height="1200"
          decoding="async"
          fetchPriority="high"
          className={`h-full w-full object-cover ${position}`}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  )
}
