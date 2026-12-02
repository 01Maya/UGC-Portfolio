import Curtain from '@/components/Curtain'
import ScrollProgress from '@/components/ScrollProgress'
import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import Marquee from '@/components/Marquee'
import Work from '@/components/Work'
import Services from '@/components/Services'
import Process from '@/components/Process'
import About from '@/components/About'
import Reviews from '@/components/Reviews'
import Faq from '@/components/Faq'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import MouseTail from '@/components/MouseTail'

export default function Page() {
  return (
    <>
      <ScrollProgress />
      <Curtain />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Work />
        <Services />
        <Process />
        <About />
        <Reviews />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <MouseTail />
    </>
  )
}
