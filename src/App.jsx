import { useEffect } from 'react'
import Header from './components/Header'
import ScrollVideoHero from './components/ScrollVideoHero'
import MenuSection from './components/MenuSection'
import AboutSection from './components/AboutSection'
import FeaturesSection from './components/FeaturesSection'
import ExperienceSection from './components/ExperienceSection'
import GallerySection from './components/GallerySection'
import TestimonialsSection from './components/TestimonialsSection'
import ReservationSection from './components/ReservationSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

export default function App() {
  // One observer reveals every [data-reveal] element below the fold.
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return els.forEach((el) => el.classList.add('is-in'))
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target) } })
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' })
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
      <Header />
      <main id="main">
        <ScrollVideoHero />
        <MenuSection />
        <AboutSection />
        <FeaturesSection />
        <ExperienceSection />
        <GallerySection />
        <TestimonialsSection />
        <ReservationSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
