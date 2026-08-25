import ContactBanner from './components/ContactBanner'
import Chatbot from './components/Chatbot'
import Footer from './components/Footer'
import Gallery from './components/Gallery'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import WhyUs from './components/WhyUs'
import { useReveal } from './hooks/useReveal'

export default function App() {
  useReveal()

  return (
    <>
      <a
        href="#services"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60]
          focus:rounded-full focus:bg-purple-brand focus:px-5 focus:py-2.5 focus:text-white"
      >
        Skip to content
      </a>

      <Header />

      <main>
        <Hero />
        <Services />
        <WhyUs />
        <Gallery />
        <ContactBanner />
      </main>

      <Footer />
      <Chatbot />
    </>
  )
}
