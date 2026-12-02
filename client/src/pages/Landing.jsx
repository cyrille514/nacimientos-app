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

  // Quien ya tiene sesión va directo al Panel
  const cta = user
    ? { to: '/panel', short: 'Ir al panel', long: 'Ir al panel' }
    : { to: '/login', short: 'Acceder', long: 'Acceder a la aplicación' }

  useEffect(() => {
    document.title = 'Gestión de Nacimientos · Registro clínico de nacimientos'
  }, [])

  return (
    <>
      <LandingHeader cta={cta} />
      <main>
        <Hero cta={cta} />
        <FeatureGrid />
        <HowItWorks />
        <SecurityBand />
        <CallToAction cta={cta} />
      </main>
      <LandingFooter />
    </>
  )
}
