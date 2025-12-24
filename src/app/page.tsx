import Hero from '@/components/sections/home/Hero'
import Services from '@/components/sections/home/Services'
import Process from '@/components/sections/home/Process'
import Stats from '@/components/sections/home/Stats'
import Testimonials from '@/components/sections/home/Testimonials'
import Cta from '@/components/sections/home/Cta'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <Process />
      <Stats />
      <Testimonials />
      <Cta />
    </>
  )
}