import Hero from '@/components/home/Hero'
import About from '@/components/home/About'
import FeaturedProducts from '@/components/home/FeaturedProducts'
import DistributorCTA from '@/components/home/DistributorCTA'
import ProjectsGallery from '@/components/home/ProjectsGallery'
import WhyMegaWatts from '@/components/home/WhyMegaWatts'
import ContactSection from '@/components/home/ContactSection'

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <FeaturedProducts />
      <DistributorCTA />
      <ProjectsGallery />
      <WhyMegaWatts />
      <ContactSection />
    </>
  )
}
