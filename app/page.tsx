import Hero from '@/components/Hero'
import ClientLogos from '@/components/ClientLogos'
import Risk from '@/components/Risk'
import Cifra from '@/components/Cifra'
import Process from '@/components/Process'
import Tecnologia from '@/components/Tecnologia'
import Resultados from '@/components/Resultados'
import ParaTi from '@/components/ParaTi'
import Empezamos from '@/components/Empezamos'
import AboutFirm from '@/components/AboutFirm'
import FAQ from '@/components/FAQ'
import CTAFinal from '@/components/CTAFinal'
import FAQSchema from '@/components/FAQSchema'
import StickyWhatsApp from '@/components/StickyWhatsApp'

export default function Home() {
  return (
    <>
      <FAQSchema />
      <Hero />
      <ClientLogos />
      <Risk />
      <Cifra />
      <Process />
      <Tecnologia />
      <Resultados />
      <ParaTi />
      <Empezamos />
      <AboutFirm />
      <FAQ />
      <CTAFinal />
      <StickyWhatsApp />
    </>
  )
}
