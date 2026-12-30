import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Marques from './components/Marques'
import Services from './components/Services'
import WhyUs from './components/WhyUs'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Dock from './components/Dock'

export default function App() {
  const [service, setService] = useState('')

  const choisir = (nom) => {
    setService(nom)
    document.querySelector('#contact')?.scrollIntoView()
  }

  return (
    <div>
      <Header />
      <main>
        <Hero />
        <Marques />
        <Services choisir={choisir} />
        <WhyUs />
        <Contact service={service} setService={setService} />
      </main>
      <Footer />
      <Dock />
    </div>
  )
}
