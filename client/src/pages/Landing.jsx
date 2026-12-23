import { useEffect } from 'react'
import { useAuth } from '../context/AuthContext'

import CallToAction from '../components/landing/CallToAction'
import FeatureGrid from '../components/landing/FeatureGrid'
import Hero from '../components/landing/Hero'
import HowItWorks from '../components/landing/HowItWorks'
import LandingFooter from '../components/landing/LandingFooter'
import LandingHeader from '../components/landing/LandingHeader'
import SecurityBand from '../components/landing/SecurityBand'

export default function Landing() {
  const { user } = useAuth()

  const cta = user
    ? {
        to: '/panel',
        short: 'Ir al panel',
        long: 'Ir al panel'
      }
    : {
        to: '/login',
        short: 'Acceder',
        long: 'Acceder a la aplicación'
      }

  useEffect(() => {
    document.title =
      'Gestión de Nacimientos · Registro clínico de nacimientos'
  }, [])

  return (
    <div className="min-h-dvh w-full">
      <LandingHeader cta={cta} />

      <main className="w-full">
        <Hero cta={cta} />

        <div id="funciones" className="scroll-mt-32 md:scroll-mt-20">
          <FeatureGrid />
        </div>

        <div id="como-funciona" className="scroll-mt-32 md:scroll-mt-20">
          <HowItWorks />
        </div>

        <div id="seguridad" className="scroll-mt-32 md:scroll-mt-20">
          <SecurityBand />
        </div>

        <CallToAction cta={cta} />
      </main>

      <LandingFooter />
    </div>
  )
}
